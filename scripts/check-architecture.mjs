import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, relative, dirname, extname, sep } from 'node:path';
import ts from 'typescript';

const root = resolve(import.meta.dirname, '..');
const normalize = (file) => file.split(sep).join('/');
const localPath = (file) => normalize(relative(root, file));
const failures = new Set();

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = resolve(directory, entry.name);
    return entry.isDirectory() ? filesIn(file) : /\.tsx?$/.test(entry.name) ? [file] : [];
  });
}

const files = ['frontend/src', 'backend/src', 'packages/shared/src'].flatMap((folder) => filesIn(resolve(root, folder)));
const graph = new Map(files.map((file) => [file, []]));

function checkBoundary(from, to) {
  if (from.startsWith('frontend/') && to.startsWith('backend/')) failures.add(`${from} imports backend code: ${to}`);
  if (from.startsWith('backend/') && to.startsWith('frontend/')) failures.add(`${from} imports frontend code: ${to}`);
  if (from.startsWith('packages/shared/') && !to.startsWith('packages/shared/')) failures.add(`${from} imports an application: ${to}`);
  if (from.startsWith('frontend/src/features/') && /^frontend\/src\/(app|routes|layouts)\//.test(to)) {
    failures.add(`${from} imports composition code: ${to}`);
  }
  if (from.startsWith('frontend/src/components/') && /^frontend\/src\/(features|app|routes|layouts)\//.test(to)) {
    failures.add(`${from} imports a feature or composition layer: ${to}`);
  }
}

for (const file of files) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const from = localPath(file);
  function addImport(specifier) {
    if (!ts.isStringLiteral(specifier)) return;
    const name = specifier.text;
    if (from.startsWith('packages/shared/') && /^(?:node:|react(?:-dom)?(?:\/|$)|express$|helmet$)/.test(name)) {
      failures.add(`${from} imports a runtime-specific dependency: ${name}`);
    }
    let target;
    if (name === '@portfolio/shared') target = resolve(root, 'packages/shared/src/index.ts');
    else if (name.startsWith('.')) {
      const asset = resolve(dirname(file), name);
      if (['.css', '.svg'].includes(extname(name)) && existsSync(asset)) return;
      target = ts.resolveModuleName(name, file, {
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      }, ts.sys).resolvedModule?.resolvedFileName;
      if (!target) failures.add(`${from} has an unresolved import: ${name}`);
    }
    if (target) {
      target = resolve(target);
      checkBoundary(from, localPath(target));
      if (graph.has(target)) graph.get(file).push(target);
    }
  }
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) addImport(node.moduleSpecifier);
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0]) addImport(node.arguments[0]);
    ts.forEachChild(node, visit);
  }
  visit(source);
}

const visited = new Set();
const active = new Set();
function visit(file, trail) {
  if (active.has(file)) {
    failures.add(`Import cycle: ${[...trail.slice(trail.indexOf(file)), file].map(localPath).join(' -> ')}`);
    return;
  }
  if (visited.has(file)) return;
  active.add(file);
  for (const target of graph.get(file)) visit(target, [...trail, file]);
  active.delete(file);
  visited.add(file);
}
for (const file of files) visit(file, []);

if (failures.size) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  const edges = [...graph.values()].reduce((count, imports) => count + imports.length, 0);
  console.info(`Architecture check passed: ${files.length} source/test files, ${edges} internal imports, no cycles or boundary violations.`);
}
