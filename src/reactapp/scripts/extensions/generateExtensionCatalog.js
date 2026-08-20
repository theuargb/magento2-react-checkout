const fs = require('fs');
const path = require('path');
const checkoutVersion = '2.0.0';
const slots = new Set(['checkout.top', 'checkout.main', 'checkout.sidebar', 'checkout.bottom', 'checkout.overlay']);
const requiredCapabilities = ['login', 'shipping-address', 'billing-address', 'shipping-method', 'payment-method', 'coupon', 'cart-items', 'totals', 'agreements', 'place-order'];
const defaultSourceRoot = path.resolve(__dirname, '../../src/checkout/extensions');
const fail = (message) => { throw new Error(`[checkout extensions] ${message}`); };
const walk = (directory) => !fs.existsSync(directory) ? [] : fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? (entry.name === 'generated' ? [] : walk(path.join(directory, entry.name))) : (entry.name === 'checkout-extension.json' ? [path.join(directory, entry.name)] : []));
const compatible = (range) => typeof range === 'string' && (range === '2' || range === '^2.0.0' || range === '>=2.0.0 <3.0.0');

function loadDescriptors(sourceRoot) {
  const extensionIds = new Set(); const entryIds = new Set();
  const descriptors = walk(sourceRoot).map((descriptorPath) => {
    let descriptor; try { descriptor = JSON.parse(fs.readFileSync(descriptorPath, 'utf8')); } catch (error) { fail(`${descriptorPath}: invalid JSON (${error.message})`); }
    const relative = path.relative(sourceRoot, path.dirname(descriptorPath));
    ['id', 'version', 'checkoutCompatibility', 'source'].forEach((key) => { if (!descriptor[key] || typeof descriptor[key] !== 'string') fail(`${relative}: ${key} is required`); });
    if (extensionIds.has(descriptor.id)) fail(`duplicate extension ID: ${descriptor.id}`); extensionIds.add(descriptor.id);
    if (!compatible(descriptor.checkoutCompatibility)) fail(`${descriptor.id}: incompatible checkout version ${descriptor.checkoutCompatibility}; this checkout is ${checkoutVersion}`);
    if (!Array.isArray(descriptor.entries) || !descriptor.entries.length) fail(`${descriptor.id}: entries must be a non-empty array`);
    descriptor.entries.forEach((entry) => { if (!entry.id || typeof entry.id !== 'string') fail(`${descriptor.id}: entry id is required`); if (entryIds.has(entry.id)) fail(`duplicate entry ID: ${entry.id}`); entryIds.add(entry.id); });
    return { ...descriptor, directory: path.dirname(descriptorPath) };
  });
  const byId = new Map(descriptors.map((descriptor) => [descriptor.id, descriptor])); const visited = new Set(); const visiting = new Set();
  const visit = (id, trail = []) => { if (visiting.has(id)) fail(`dependency cycle: ${[...trail, id].join(' -> ')}`); if (visited.has(id)) return; const descriptor = byId.get(id); if (!descriptor) fail(`missing extension dependency: ${id}`); visiting.add(id); (descriptor.dependencies || []).forEach((dependency) => visit(dependency, [...trail, id])); visiting.delete(id); visited.add(id); };
  descriptors.forEach((descriptor) => visit(descriptor.id)); return descriptors.sort((a, b) => a.id.localeCompare(b.id));
}
function entryImportPath(descriptor, entry, catalogPath) { if (!entry.component || typeof entry.component !== 'string' || !entry.component.startsWith('./')) fail(`${descriptor.id}:${entry.id}: component must be a relative path`); const componentPath = path.resolve(descriptor.directory, entry.component); if (!fs.existsSync(componentPath)) fail(`${descriptor.id}:${entry.id}: component does not exist: ${entry.component}`); let relative = path.relative(path.dirname(catalogPath), componentPath).replace(/\\/g, '/'); if (!relative.startsWith('.')) relative = `./${relative}`; return relative; }
function buildCatalog(descriptors, catalogPath) {
  const imports = []; const allEntries = new Map(); const renderers = { 'payment-renderer': new Map(), 'shipping-renderer': new Map() }; let index = 0;
  descriptors.forEach((descriptor) => descriptor.entries.forEach((entry) => {
    if (!['slot', 'payment-renderer', 'shipping-renderer'].includes(entry.type)) fail(`${descriptor.id}:${entry.id}: unsupported entry type ${entry.type}`);
    if (entry.type === 'slot' && ((!entry.replaces && !slots.has(entry.slot)) || (!entry.replaces && !Number.isFinite(Number(entry.order))) || (entry.slot && !slots.has(entry.slot)))) fail(`${descriptor.id}:${entry.id}: slot entries require a supported slot and numeric order`);
    if (entry.type !== 'slot' && !entry.key) fail(`${descriptor.id}:${entry.id}: renderer entries require key`);
    const identifier = `Extension${index++}`; imports.push(`import ${identifier} from '${entryImportPath(descriptor, entry, catalogPath)}';`); const normalized = { ...entry, extensionId: descriptor.id, identifier, order: Number(entry.order) || 0 }; allEntries.set(entry.id, normalized);
    if (entry.type !== 'slot') { const map = renderers[entry.type]; if (map.has(entry.key)) fail(`duplicate ${entry.type} key ${entry.key}`); map.set(entry.key, normalized); }
  }));
  const replaced = new Set(); const replacementTargets = new Set();
  [...allEntries.values()].forEach((entry) => { if (!entry.replaces) return; const target = allEntries.get(entry.replaces); if (!target) fail(`${entry.id}: replacement target does not exist: ${entry.replaces}`); if (replacementTargets.has(target.id)) fail(`${entry.id}: multiple replacements target ${target.id}`); if (target.type !== entry.type) fail(`${entry.id}: replacement type must match ${target.id}`); replacementTargets.add(target.id); replaced.add(target.id); if (entry.type === 'slot') { if (!entry.slot) entry.slot = target.slot; if (entry.order === 0) entry.order = target.order; } });
  const active = [...allEntries.values()].filter((entry) => !replaced.has(entry.id));
  requiredCapabilities.forEach((capability) => { const matches = active.filter((entry) => entry.type === 'slot' && entry.provides === capability); if (matches.length !== 1) fail(`required capability ${capability} must have exactly one active block (found ${matches.length})`); });
  const slotMap = {}; active.filter((entry) => entry.type === 'slot').forEach((entry) => { (slotMap[entry.slot] ||= []).push(entry); }); Object.values(slotMap).forEach((items) => items.sort((a, b) => a.order - b.order || a.extensionId.localeCompare(b.extensionId) || a.id.localeCompare(b.id)));
  const slotText = Object.entries(slotMap).sort(([a], [b]) => a.localeCompare(b)).map(([slot, entries]) => `  '${slot}': [${entries.map((entry) => `{ id: '${entry.id}', order: ${entry.order}, Component: ${entry.identifier} }`).join(', ')}],`).join('\n');
  const rendererText = (type) => [...renderers[type].values()].filter((entry) => !replaced.has(entry.id)).sort((a, b) => a.key.localeCompare(b.key)).map((entry) => `  '${entry.key}': ${entry.identifier},`).join('\n'); const object = (content) => content ? `{\n${content}\n}` : '{}';
  return `${imports.join('\n')}\n\n// Generated by scripts/extensions/generateExtensionCatalog.js. Do not edit.\nconst slots = ${object(slotText)};\nconst paymentRenderers = ${object(rendererText('payment-renderer'))};\nconst shippingRenderers = ${object(rendererText('shipping-renderer'))};\nexport const getSlotEntries = (name) => slots[name] || [];\nexport const getPaymentMethodRenderers = () => paymentRenderers;\nexport const getShippingMethodRenderers = () => shippingRenderers;\n`;
}
function generateExtensionCatalog({ sourceRoot = defaultSourceRoot, catalogPath } = {}) { const output = catalogPath || path.join(sourceRoot, 'generated/catalog.js'); fs.mkdirSync(path.dirname(output), { recursive: true }); fs.writeFileSync(output, buildCatalog(loadDescriptors(sourceRoot), output)); }
module.exports = { buildCatalog, generateExtensionCatalog, loadDescriptors, requiredCapabilities };
if (require.main === module) generateExtensionCatalog();
