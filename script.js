const OWNER = 'UsmanKD8';
const repoListEl = document.getElementById('repo-list');
const patInput = document.getElementById('pat');
const fetchBtn = document.getElementById('fetch');

function el(tag, props = {}, children = []){
  const e = document.createElement(tag);
  Object.entries(props).forEach(([k,v])=>{
    if(k === 'class') e.className = v; else e.setAttribute(k,v);
  });
  children.forEach(c => typeof c === 'string' ? e.appendChild(document.createTextNode(c)) : e.appendChild(c));
  return e;
}

async function fetchRepos(){
  repoListEl.innerHTML = '';
  const token = patInput.value.trim();
  try{
    let url, headers={};
    if(token){
      url = 'https://api.github.com/user/repos?per_page=100';
      headers['Authorization'] = `token ${token}`;
    } else {
      url = `https://api.github.com/users/${OWNER}/repos?per_page=100`;
    }
    const res = await fetch(url, {headers});
    if(res.status === 401){
      repoListEl.appendChild(el('div',{},[ 'Unauthorized — invalid token.' ]));
      return;
    }
    const repos = await res.json();
    if(!Array.isArray(repos)){
      repoListEl.appendChild(el('div',{},[ 'Unexpected response from GitHub API.' ]));
      console.error(repos);
      return;
    }
    repos.sort((a,b)=>a.name.localeCompare(b.name));
    if(repos.length === 0) repoListEl.appendChild(el('div',{},['No repos found']));
    for(const r of repos){
      const card = el('div',{class:'repo'},[]);
      const meta = el('div',{class:'meta'},[]);
      meta.appendChild(el('h3',{},[r.full_name]));
      if(r.description) meta.appendChild(el('p',{},[r.description]));
      const actions = el('div',{class:'actions'},[]);
      const openBtn = el('a',{href:r.html_url,target:'_blank'},['Open repo']);
      actions.appendChild(openBtn);
      // If repo has pages or homepage, provide quick open
      if(r.homepage){
        actions.appendChild(el('a',{href:r.homepage,target:'_blank'},['Open homepage']));
      }
      // Provide direct link to README on main branch
      actions.appendChild(el('a',{href:`${r.html_url}/blob/${r.default_branch}/README.md`,target:'_blank'},['Open README']));
      card.appendChild(meta);
      card.appendChild(actions);
      repoListEl.appendChild(card);
    }
  }catch(err){
    repoListEl.appendChild(el('div',{},['Error: ' + err.message]));
    console.error(err);
  }
}

fetchBtn.addEventListener('click', fetchRepos);
// Auto-fetch public repos on load
window.addEventListener('load', fetchRepos);
