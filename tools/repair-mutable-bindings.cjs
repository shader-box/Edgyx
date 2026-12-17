const fs = require('fs');
const path = require('path');
const deps = process.env.NEXUS_DECODE_DEPS || path.join(process.env.LOCALAPPDATA, 'Temp', 'nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83', 'node_modules');
const parse = require(path.join(deps, '@babel/parser')).parse;
const traverse = require(path.join(deps, '@babel/traverse')).default;
let remaining = 0;
for (const name of ['loader.js', 'module.js', 'module-edmentum.js', 'novamodule.js']) {
  const file = path.join(__dirname, '..', 'reconstructed', name);
  let source = fs.readFileSync(file, 'utf8');
  const ast = parse(source, {sourceType:'module'}), declarations = new Set();
  traverse(ast, {Scope(p) {
    for (const binding of Object.values(p.scope.bindings)) {
      if (binding.kind !== 'const' || !binding.constantViolations.length) continue;
      const declaration = binding.path.findParent(q => q.isVariableDeclaration());
      if (declaration) declarations.add(declaration.node.start);
    }
  }});
  if (process.argv.includes('--write')) {
    for (const offset of [...declarations].sort((a,b)=>b-a)) {
      if (source.slice(offset, offset+5) !== 'const') throw Error('Unexpected declaration offset');
      source = source.slice(0,offset) + 'let' + source.slice(offset+5);
    }
    fs.writeFileSync(file,source);
    console.log(name + ': repaired ' + declarations.size + ' mutable declarations');
  } else {
    remaining += declarations.size;
    console.log(name + ': ' + declarations.size + ' const declarations with assignments');
  }
}
if (remaining) process.exitCode = 1;
