class AbrigoAnimais {
  static #ANIMAIS = {
    Rex:   { especie: 'cão',   brinquedos: ['RATO', 'BOLA'] },
    Mimi:  { especie: 'gato',  brinquedos: ['BOLA', 'LASER'], isGato: true },
    Fofo:  { especie: 'gato',  brinquedos: ['BOLA', 'RATO', 'LASER'], isGato: true },
    Zero:  { especie: 'gato',  brinquedos: ['RATO', 'BOLA'], isGato: true },
    Bola:  { especie: 'cão',   brinquedos: ['CAIXA', 'NOVELO'] },
    Bebe:  { especie: 'cão',   brinquedos: ['LASER', 'RATO', 'BOLA'] },
    Loco:  { especie: 'jabuti',brinquedos: ['SKATE', 'RATO'], isLoco: true },
  };

  static #VALIDO_ANIMAL = new Set(Object.keys(AbrigoAnimais.#ANIMAIS));
  static #VALIDO_BRINQUEDO = new Set(
    Object.values(AbrigoAnimais.#ANIMAIS).flatMap(a => a.brinquedos)
  );

  static #csv(txt) {
    if (!txt) return [];
    return txt.split(',').map(s => s.trim()).filter(Boolean);
  }

  static #temDuplicados(arr) {
    return new Set(arr).size !== arr.length;
  }

  static #ehSubsequencia(mostrados, desejados) {
    let i = 0;
    for (const item of mostrados) {
      if (item === desejados[i]) i++;
      if (i === desejados.length) return true;
    }
    return desejados.length === 0;
  }

  static #contémTodos(itens, requeridos) {
    const set = new Set(itens);
    return requeridos.every(r => set.has(r));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = AbrigoAnimais.#csv(brinquedosPessoa1);
    const p2 = AbrigoAnimais.#csv(brinquedosPessoa2);
    const ordem = AbrigoAnimais.#csv(ordemAnimais);

    if (ordem.length === 0 || ordem.some(a => !AbrigoAnimais.#VALIDO_ANIMAL.has(a)) || AbrigoAnimais.#temDuplicados(ordem)) {
      return { erro: 'Animal inválido' };
    }

    const brinquedoInvalidoP1 = p1.some(b => !AbrigoAnimais.#VALIDO_BRINQUEDO.has(b)) || AbrigoAnimais.#temDuplicados(p1);
    const brinquedoInvalidoP2 = p2.some(b => !AbrigoAnimais.#VALIDO_BRINQUEDO.has(b)) || AbrigoAnimais.#temDuplicados(p2);
    if (brinquedoInvalidoP1 || brinquedoInvalidoP2) {
      return { erro: 'Brinquedo inválido' };
    }

    const adotadosPorPessoa = { 1: 0, 2: 0 };
    const pessoaTemGato = { 1: false, 2: false };

    const podeAdotar = (nPessoa, animal) => {
      const mostrados = nPessoa === 1 ? p1 : p2;
      if (adotadosPorPessoa[nPessoa] >= 3) return false;
      if (animal.isGato && pessoaTemGato[nPessoa]) return false;
      if (!animal.isLoco) {
        return AbrigoAnimais.#ehSubsequencia(mostrados, animal.brinquedos);
      }
      const temCompanhia = adotadosPorPessoa[nPessoa] >= 1;
      const temBrinquedos = AbrigoAnimais.#contémTodos(mostrados, animal.brinquedos);
      return temCompanhia && temBrinquedos;
    };

    const resultado = {};
    for (const nome of ordem) {
      const animal = AbrigoAnimais.#ANIMAIS[nome];
      const p1Ok = podeAdotar(1, animal);
      const p2Ok = podeAdotar(2, animal);

      let destino = 'abrigo';
      if (p1Ok && p2Ok) {
        destino = 'abrigo';
      } else if (p1Ok) {
        destino = 'pessoa 1';
        adotadosPorPessoa[1] += 1;
        if (animal.isGato) pessoaTemGato[1] = true;
      } else if (p2Ok) {
        destino = 'pessoa 2';
        adotadosPorPessoa[2] += 1;
        if (animal.isGato) pessoaTemGato[2] = true;
      }
      resultado[nome] = `${nome} - ${destino}`;
    }

    const lista = Object.keys(resultado)
      .sort((a, b) => a.localeCompare(b))
      .map(nome => resultado[nome]);

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
