const byId = (id) => document.getElementById(id)
let quantity = 3,
  repaired = false
function checkout() {
  const rejectsA = quantity < 1,
    rejectsB = repaired ? quantity < 1 : quantity === 0
  const result = (rejects) =>
    rejects ? 'Raises ValueError' : 'Returns ' + String(2 * quantity).replace('-', '−')
  byId('a').textContent = result(rejectsA)
  byId('b').textContent = result(rejectsB)
  byId('b').classList.toggle('failed', rejectsA !== rejectsB)
  byId('guard').textContent = repaired ? 'if quantity < 1:' : 'if quantity == 0:'
  byId('repair').textContent = repaired ? 'Restore original B' : 'Fix patch B'
  byId('repair').setAttribute('aria-pressed', String(repaired))
  byId('explain').textContent =
    rejectsA !== rejectsB
      ? 'Patch B only rejects zero. It returns a negative price. Patch A raises the expected error.'
      : quantity < 0
        ? 'The new guard rejects all negative quantities. Try another value.'
        : (quantity ? 'Both return the expected total.' : 'Both reject zero.') +
          (repaired ? ' Test the new guard with −1.' : ' Try a negative quantity.')
  document
    .querySelectorAll('[data-qty]')
    .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.qty) === quantity)))
}
document.querySelectorAll('[data-qty]').forEach((b) =>
  b.addEventListener('click', () => {
    quantity = Number(b.dataset.qty)
    checkout()
  }),
)
byId('repair').addEventListener('click', () => {
  repaired = !repaired
  checkout()
})
const examples = [
  [2, 1, 1],
  [0, 3, -1],
  [1, 1, 0],
  [-2, -4, 1],
]
function evaluateModel(step) {
  const weight = step === 0 ? 1 : 2,
    saved = step === 2 ? 2 : 1
  const correct = examples.filter(([x, y, label]) => Math.sign(weight * x - weight * y) === label).length
  byId('pred').textContent = correct + '/4'
  byId('weights').textContent = 'model.json  [' + weight + ', −' + weight + ']'
  byId('valid').textContent = weight === saved ? 'Pass' : 'Stale'
  byId('valid').classList.toggle('failed', weight !== saved)
  byId('why').textContent = [
    'The weights match the saved evaluation.',
    'The scores doubled. All labels stayed correct, but the report describes the old weights.',
    'The new evaluation now describes the doubled weights.',
  ][step]
  document
    .querySelectorAll('[data-step]')
    .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.step) === step)))
}
document
  .querySelectorAll('[data-step]')
  .forEach((b) => b.addEventListener('click', () => evaluateModel(Number(b.dataset.step))))
const scenes = [
  [
    'Authorized',
    'The original test sent just one request. It passed, and the controller issued the permit.',
    'Record the flaw →',
  ],
  [
    'Revoked',
    'A disabled limiter passed the same test. Recording the defect revoked permit-41. Execution was blocked.',
    'Pass a corrected test →',
  ],
  [
    'Still revoked',
    'The corrected test supports a new claim. The agent must request a new permit. The old permit stays revoked.',
    'Replay',
  ],
]
let scene = 0
byId('next').addEventListener('click', () => {
  scene = (scene + 1) % scenes.length
  const [title, description, action] = scenes[scene]
  byId('permit').textContent = title
  byId('reason').textContent = description
  byId('next').textContent = action
})
checkout()
evaluateModel(0)
