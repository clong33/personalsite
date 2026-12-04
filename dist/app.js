const map = document.querySelector('.service-map');
const heading = map.querySelector('.map-note strong');
const note = map.querySelector('.map-note p');
const lenses = {
  upload: [heading.textContent, note.textContent],
  platform: ['Platform engineering', 'EC2 instances supply the compute. Kubernetes schedules the API and worker separately, so more workers can drain a backlog without adding API replicas.'],
  release: ['CI/CD deployment', 'A worker change runs through tests and becomes a versioned image. Kubernetes rolls out that image to worker pods without redeploying the API.']
};
const controls = map.querySelector('.map-controls');
const buttons = controls.querySelectorAll('button');
for (const button of buttons) {
  button.addEventListener('click', () => {
    map.dataset.view = button.dataset.lens;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    [heading.textContent, note.textContent] = lenses[map.dataset.view];
  });
}
controls.hidden = false;
const patterns={delivery:{title:'A safer path to production',intro:'A reference flow that separates building an artifact from deciding where it runs.',steps:['Review a source change and run automated checks against the proposed commit.','Build a versioned container image. Scan the artifact and record its provenance before promotion.','Update the desired image reference in a configuration repository through a reviewable change.','Reconcile the approved state into the cluster. Use admission policies to check the workload against defined rules.','Watch rollout health and application signals. Revert desired state when a release needs to be rolled back.']},cluster:{title:'A cluster with clear boundaries',intro:'A reference approach to a shared Kubernetes platform. Each boundary needs to match the trust requirements of the workloads.',steps:['Identify trust boundaries first. Decide which workloads can safely share a cluster and which require stronger separation.','Organize workloads into namespaces with scoped roles and dedicated service accounts. Apply least privilege to people and services.','Define network policies with an appropriate network implementation, resource quotas, and workload security requirements.','Manage secrets through an explicit lifecycle. Restrict access, rotate credentials, and avoid committing sensitive values.','Collect logs, metrics, and audit events. Test both the intended access and the paths that should be denied.']}};
const dialog=document.querySelector('#pattern-dialog');let previousFocus;
document.querySelectorAll('[data-pattern]').forEach(button=>button.addEventListener('click',()=>{const pattern=patterns[button.dataset.pattern];document.querySelector('#dialog-title').textContent=pattern.title;document.querySelector('#dialog-intro').textContent=pattern.intro;document.querySelector('#dialog-steps').replaceChildren(...pattern.steps.map(text=>{const item=document.createElement('li');item.textContent=text;return item}));previousFocus=button;dialog.showModal();document.querySelector('#close-dialog').focus()}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()}});
dialog.addEventListener('close',()=>previousFocus?.focus());
