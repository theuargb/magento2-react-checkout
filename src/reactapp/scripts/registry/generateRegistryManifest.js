const fs = require('fs');
const path = require('path');

const reactAppRoot = path.resolve(__dirname, '../..');
const repositoryRoot = path.resolve(reactAppRoot, '../..');
const sourceRoot = path.join(reactAppRoot, 'src');
const registryPath = path.join(repositoryRoot, 'registry.json');
const githubItemPrefix = 'friends-of-hyva/magento2-react-checkout';

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(entryPath);
    return [entryPath];
  });
}

function sourceFile(filePath) {
  const sourceRelativePath = path
    .relative(sourceRoot, filePath)
    .replace(/\\/g, '/');
  return {
    path: path.relative(repositoryRoot, filePath).replace(/\\/g, '/'),
    type: 'registry:file',
    target: `~/src/${sourceRelativePath}`,
  };
}

function filesIn(relativeDirectory) {
  const directory = path.join(sourceRoot, relativeDirectory);
  return walk(directory)
    .filter((filePath) => !filePath.includes('/generated/catalog.js'))
    .map(sourceFile);
}

function item(
  name,
  title,
  description,
  files,
  registryDependencies = [],
  type = 'registry:block'
) {
  return {
    name,
    type,
    title,
    description,
    ...(registryDependencies.length ? { registryDependencies } : {}),
    files,
  };
}

const coreFiles = [
  ...filesIn('api'),
  ...filesIn('context'),
  ...filesIn('hook'),
  ...filesIn('i18n'),
  ...filesIn('utils'),
  ...filesIn('checkout'),
  sourceFile(path.join(sourceRoot, 'config.js')),
];

const uiItems = fs
  .readdirSync(path.join(sourceRoot, 'components/common'), {
    withFileTypes: true,
  })
  .filter((entry) => entry.isDirectory())
  .map((entry) =>
    item(
      `checkout-ui-${entry.name.toLowerCase()}`,
      entry.name,
      `Checkout UI primitive: ${entry.name}.`,
      filesIn(path.join('components/common', entry.name)),
      [`${githubItemPrefix}/checkout-core`],
      'registry:ui'
    )
  );

const blockDirectories = fs
  .readdirSync(path.join(sourceRoot, 'components'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== 'common')
  .map((entry) => entry.name);

const blockItems = blockDirectories.map((directory) =>
  item(
      `checkout-block-${directory.toLowerCase()}`,
    directory,
    `Checkout block: ${directory}.`,
    filesIn(path.join('components', directory)),
      [`${githubItemPrefix}/checkout-core`],
      'registry:block'
  )
);

const allCheckoutFiles = walk(sourceRoot)
  .filter(
    (filePath) =>
      !filePath.includes('/checkout/extensions/generated/catalog.js')
  )
  .map(sourceFile);

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'hyva-react-checkout',
  homepage: 'https://github.com/friends-of-hyva/magento2-react-checkout',
  items: [
    item(
      'checkout-core',
      'Checkout core',
      'Magento checkout state, API clients, hooks, utilities, and extension runtime.',
      coreFiles,
      [],
      'registry:base'
    ),
    ...uiItems,
    ...blockItems,
    item(
      'checkout-default',
      'Default checkout',
      'The complete ready-to-use React checkout source tree.',
      allCheckoutFiles,
      [
        `${githubItemPrefix}/checkout-core`,
        ...uiItems.map((entry) => `${githubItemPrefix}/${entry.name}`),
        ...blockItems.map((entry) => `${githubItemPrefix}/${entry.name}`),
      ],
      'registry:block'
    ),
  ],
};

fs.writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`);
