let amigos = [];

function adicionar() {
    let amigo = document.getElementById('nome-amigo');
    if (amigo.value == '') {
      alert('informe o nome do amigo');
      return;
    }

    if(amigos.includes(amigo.value)) {
      alert('Nome ja adicionado!');
      return;
    }


    let lista = document.getElementById('lista-amigos');
    amigos.push(amigo.value);
    if (lista.textContent == '') {
    lista.textContent = amigo.value;
    } else {
        lista.textContent = lista.textContent + ', ' + amigo.value;
    }
    amigo.value = '';
    
}

function sortear() {
    if (amigos.length < 4) {
        alert('Adicione pelo menos 4 amigos!');
        return;
    }
  embaralhar(amigos);
  const sorteio = document.getElementById('lista-sorteio');
  sorteio.replaceChildren();

  for (let i = 0; i < amigos.length; i++) {
    const proximo = i === amigos.length - 1 ? amigos[0] : amigos[i + 1];
    const linha = document.createElement('span');
    linha.textContent = amigos[i] + ' --> ' + proximo;
    sorteio.append(linha, document.createElement('br'));
  }
}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('lista-sorteio').replaceChildren();
}
