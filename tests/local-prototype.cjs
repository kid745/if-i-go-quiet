// Run the single-file app's pure helpers without browser storage or network access.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(require.resolve('../index.html'), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const context = vm.createContext({crypto: require('node:crypto').webcrypto, TextEncoder})
function load(start, end) {
  const from = script.indexOf(start)
  const to = script.indexOf(end, from)
  assert(from >= 0 && to > from, start)
  vm.runInContext(script.slice(from, to), context)
}
load('const emptyState=', 'const safe=')
load('function chatAddress(', 'const maxRecipients')
load('const methods=', 'function verifyDraft')
load('function accountId(', 'let accountKey=')
const {accountId, passwordHash, normalizeState} = context
assert.equal(accountId(' Demo@Example.com '), 'demo@example.com')
assert.equal(accountId('+84 901-234-567'), '+84901234567')
assert.equal(accountId('bad@'), '')
assert.equal(accountId('123'), '')
const letter = {subject:'Mẫu', address:'a@example.com', to:'A', body:'Xin chào'}
const restore = verifier => normalizeState({days:7,last:null,letters:[{...letter,verifier}]},true).letters[0]
assert.equal(restore().type, 'email')
for(const [method,identifier] of [['phone','0901234567'],['x','@minh'],['gmail','demo@gmail.com']]){
  const v = {method,identifier,verified:true}
  assert.equal(restore(v).verifier.identifier,identifier)
  assert.throws(()=>restore({...v,verified:false}))
  assert.throws(()=>restore({...v,identifier:'?'}))
}
async function testHashes(){
  const hash = await passwordHash('a','example-only')
  assert.match(hash,/^[a-f0-9]{64}$/)
  assert.equal(await passwordHash('a','example-only'),hash)
  assert.notEqual(await passwordHash('b','example-only'),hash)
  assert.notEqual(await passwordHash('a','different'),hash)
  console.log('PASS local account and verifier checks')
}
testHashes().catch(error=>{console.error(error);process.exitCode=1})
