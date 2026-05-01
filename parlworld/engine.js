function breed(p1, p2) {
  const avg = Math.floor((p1.power + p2.power) / 2);

  let closest = pals[0];

  pals.forEach(p => {
    if (Math.abs(p.power - avg) < Math.abs(closest.power - avg)) {
      closest = p;
    }
  });

  return closest.name;
}

function showResult(name) {
  const pal = pals.find(p => p.name === name);

  document.getElementById("resultCard").innerHTML = `
    <div class="card">
      <h2>${pal.name}</h2>
      <p>Type: ${pal.type}</p>
      <p>Rarity: ⭐${pal.rarity}</p>
    </div>
  `;
}

function calculate() {
  const p1 = pals.find(p => p.name === document.getElementById("search1").value);
  const p2 = pals.find(p => p.name === document.getElementById("search2").value);

  if (!p1 || !p2) return;

  showResult(breed(p1, p2));
}

function setupSearch(inputId, listId) {
  const input = document.getElementById(inputId);
  const list = document.getElementById(listId);

  input.addEventListener("input", () => {
    list.innerHTML = "";
    const value = input.value.toLowerCase();

    pals.filter(p => p.name.toLowerCase().includes(value))
    .forEach(p => {
      const div = document.createElement("div");
      div.innerText = p.name;
      div.onclick = () => {
        input.value = p.name;
        list.innerHTML = "";
      };
      list.appendChild(div);
    });
  });
}

setupSearch("search1", "list1");
setupSearch("search2", "list2");

function findChain(target) {
  const queue = pals.map(p => ({name: p.name, path:[p.name]}));
  const visited = new Set();

  while(queue.length) {
    const current = queue.shift();

    if(current.name === target) return current.path;

    pals.forEach(p => {
      const child = breed(
        pals.find(x=>x.name===current.name),
        p
      );

      if(!visited.has(child)) {
        visited.add(child);
        queue.push({
          name: child,
          path: [...current.path, p.name, "→ "+child]
        });
      }
    });
  }
}

function showChain() {
  const target = document.getElementById("target").value;
  const result = findChain(target);

  document.getElementById("chain").innerText =
    result ? result.join(" → ") : "Not found";
}