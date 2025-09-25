// ========= CONFIG: altere os valores base dos crimes aqui =========
// Cada item: id (string) -> {label, pena: number (dias), multa: number (reais), fianca: number (reais, se quiser override)}
// Você pode ajustar qualquer valor neste objeto para editar rapidamente.
const crimesData = {
  "1.1": {label:"1.1 - Homicídio", pena:35, multa:5250},
  "1.2": {label:"1.2 - Tentativa de Homicídio", pena:20, multa:2660},

  "2.1": {label:"2.1 - Lesão corporal", pena:5, multa:2100},
  "2.2": {label:"2.2 - Sequestro", pena:15, multa:3500},
  "2.3": {label:"2.3 - Cárcere Privado", pena:10, multa:1750},
  "2.5": {label:"2.5 - Prisão Militar", pena:40, multa:0},
  "2.6": {label:"2.6 - Prevaricação", pena:40, multa:6300},
  "2.7": {label:"2.7 - Obstrução de justiça", pena:10, multa:3000},
  "2.8": {label:"2.8 - Tentativa de suborno", pena:20, multa:5600},

  "3.1": {label:"3.1 - Furto", pena:10, multa:2100},
  "3.2": {label:"3.2 - Receptação de Veículos", pena:5, multa:2100},
  "3.3": {label:"3.3 - Tentativa de Furto", pena:5, multa:1050},
  "3.4": {label:"3.4 - Furto de Veículos", pena:5, multa:2100},
  "3.5": {label:"3.5 - Invasão de Imóvel", pena:20, multa:5600},
  "3.6": {label:"3.6 - Roubo", pena:15, multa:2100},
  "3.7": {label:"3.7 - Roubo/Furto de Viatura", pena:150, multa:14000},
  "3.8": {label:"3.8 - Estabelecimento não licenciado", pena:0, multa:15000},
  "3.9": {label:"3.9 - Falsificação de documento de alvará", pena:25, multa:10000},

  "4.1": {label:"4.1 - Assalto", pena:10, multa:3500},
  "4.2": {label:"4.2 - Furto a Caixa Eletrônico", pena:10, multa:3500},
  "4.3": {label:"4.3 - Extorsão", pena:10, multa:3500},

  "5.3": {label:"5.3 - Trafico de armas", pena:30, multa:10500},
  "5.4": {label:"5.4 - Porte de arma Pesada", pena:15, multa:5250},
  "5.5": {label:"5.5 - Porte de arma Leve", pena:10, multa:2450},
  "5.6": {label:"5.6 - Posse de Munição (-250)", pena:5, multa:1750},
  "5.7": {label:"5.7 - Posse de Arma Branca", pena:5, multa:0},
  "5.8": {label:"5.8 - Tráfico de munição (+250)", pena:30, multa:7000},
  "5.10": {label:"5.10 - Posse de materiais ilegais", pena:5, multa:2450},

  "6.3": {label:"6.3 - Posse de Drogas (1 a 6)", pena:0, multa:0},
  "6.4": {label:"6.4 - Tráfico de drogas", pena:25, multa:8750},

  "8.1": {label:"8.1 - Falsidade Ideológica", pena:25, multa:5600},
  "8.3": {label:"8.3 - Formação de quadrilha", pena:10, multa:2800},
  "8.4": {label:"8.4 - Associação Criminosa", pena:10, multa:1400},
  "8.5": {label:"8.5 - Desordem em tribunal", pena:5, multa:0},

  "10.1": {label:"10.1 - Ameaça", pena:10, multa:1400},
  "10.3": {label:"10.3 - Desobediência", pena:10, multa:1400},
  "10.8": {label:"10.8 - Vandalismo", pena:10, multa:3500},
  "10.8.1": {label:"10.8.1 - Dano ao patrimonio público", pena:15, multa:0},
  "10.9": {label:"10.9 - Abuso de Autoridade", pena:10, multa:10500},
  "10.10": {label:"10.10 - Uso de mascara", pena:10, multa:5600},
  "10.11": {label:"10.11 - Uso de equipamentos restritos", pena:10, multa:5600},
  "10.19": {label:"10.19 - Omissão de socorro", pena:10, multa:3500},
  "10.20": {label:"10.20 - Bloqueio de via pública", pena:10, multa:5600},
  "10.21": {label:"10.21 - Desordem em local público", pena:30, multa:5600},

  "11.1": {label:"11.1 - Tentativa de Fuga", pena:10, multa:1400},
  "11.4": {label:"11.4 - Corridas ilegais", pena:20, multa:2100},
  "11.6": {label:"11.6 - Estacionar em Local Proibido", pena:0, multa:1400},
  "11.7": {label:"11.7 - Pousar em Local Proibido", pena:0, multa:7000},
  "11.8": {label:"11.8 - Manobra imprudente com aeronave", pena:0, multa:35000},
  "11.9": {label:"11.9 - Veículo Abandonado", pena:0, multa:1050},
  "11.11": {label:"11.11 - Dano ao Patrimônio", pena:0, multa:1400},
  "11.12": {label:"11.12 - Veículo Danificado", pena:0, multa:1400},
  "11.13": {label:"11.13 - Bloquear ou Danificar Viatura", pena:0, multa:2100},
  "11.15": {label:"11.15 - Conduzir sem habilitação", pena:0, multa:1400},
  "11.16": {label:"11.16 - Homicídio Culposo no Trânsito", pena:5, multa:3500},
  "11.17": {label:"11.17 - Tentativa de homicídio no trânsito", pena:5, multa:3500},

  "14.1": {label:"14.1 - Desacato a autoridade", pena:5, multa:1400},
  "14.2": {label:"14.2 - Resistência a Prisão", pena:5, multa:0}
};

// ==================================================================
// Inicialização e lógica
document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = Array.from(document.querySelectorAll(".crime"));
  const penaEl = document.getElementById("penaTotal");
  const multaEl = document.getElementById("multaTotal");
  const fiancaEl = document.getElementById("fiancaTotal");
  const selectedList = document.getElementById("selectedList");
  const limparBtn = document.getElementById("limparBtn");
  const copyBtn = document.getElementById("copyBtn");
  const advCheckbox = document.getElementById("advConstituido");
  const oacCheckbox = document.getElementById("possuiOAC");

  function calc() {
    // soma base
    let totalPena = 0;
    let totalMulta = 0;
    let selected = [];

    checkboxes.forEach(cb=>{
      if(cb.checked){
        const id = cb.dataset.id;
        const data = crimesData[id];
        if(data){
          totalPena += Number(data.pena || 0);
          totalMulta += Number(data.multa || 0);
          selected.push(`${id} - ${data.label.replace(/^\d+\.\d+\s*-\s*/,'')}`);
        } else {
          // caso o crime não esteja no objeto, deixe zero mas liste
          selected.push(id);
        }
      }
    });

    // aplicar agravantes/atenuantes
    // Ordem: primeiro aumentos obrigatórios (ex: OAC), depois atenuantes (reduções)
    if(oacCheckbox.checked){
      // "Aumento obrigatório de 300%" => soma + 300% = multiplicar por 4
      totalPena = totalPena * 4;
      totalMulta = totalMulta * 4;
    }

    if(advCheckbox.checked){
      // Advogado constituído: redução obrigatória de 30% -> multiplica por 0.7
      totalPena = totalPena * 0.7;
      // Observação: segundo seu texto, em caso de fiança não deve cobrar multa (exceto CTB)
      // Aqui aplicamos redução apenas na pena. Mantivemos multa intacta.
    }

    // fiança simples: por padrão, definimos fianca = metade da multa
    let fianca = Math.round(totalMulta * 5.5);

    // se existir fiança especial por crime, poderia combinar aqui (não implementado por padrão)
    // Arredondar e formatar
    totalPena = Math.round(totalPena);
    totalMulta = Math.round(totalMulta);

    penaEl.textContent = totalPena;
    multaEl.textContent = formatReal(totalMulta);
    fiancaEl.textContent = formatReal(fianca);

    // atualizar lista selecionada
    selectedList.innerHTML = "";
    if(selected.length === 0){
      selectedList.innerHTML = "<small>Nenhum crime selecionado.</small>";
    } else {
      selected.forEach(s=>{
        const item = document.createElement("div");
        item.className = "sel-item";
        item.textContent = s;
        selectedList.appendChild(item);
      });
    }

    return {totalPena,totalMulta,fianca,selected};
  }

  function formatReal(v){
    return "R$" + v.toLocaleString('pt-BR');
  }

  // ligar eventos
  checkboxes.forEach(cb=>{
    cb.addEventListener("change",calc);
  });
  advCheckbox.addEventListener("change",calc);
  oacCheckbox.addEventListener("change",calc);

  limparBtn.addEventListener("click",()=>{
    checkboxes.forEach(cb => cb.checked = false);
    advCheckbox.checked = false;
    oacCheckbox.checked = false;
    document.getElementById("nomePreso").value = "";
    document.getElementById("rgPreso").value = "";
    document.getElementById("rgAdv").value = "";
    calc();
  });

  copyBtn.addEventListener("click", ()=>{
    const nome = document.getElementById("nomePreso").value || "[não informado]";
    const rg = document.getElementById("rgPreso").value || "[não informado]";
    const rgadv = document.getElementById("rgAdv").value || "[não informado]";
    const res = calc();
    const lines = [];
    lines.push(`Nome: ${nome}`);
    lines.push(`RG: ${rg}`);
    lines.push(`RG Advogado: ${rgadv}`);
    lines.push("");
    lines.push(`PENA (dias): ${res.totalPena}`);
    lines.push(`MULTA: ${formatReal(res.totalMulta)}`);
    lines.push(`FIANÇA: ${formatReal(res.fianca)}`);
    lines.push("");
    lines.push("CRIMES:");
    if(res.selected.length) res.selected.forEach(s => lines.push(" - " + s));
    else lines.push(" - Nenhum crime selecionado.");
    const text = lines.join("\n");
    navigator.clipboard.writeText(text).then(()=>{
      copyBtn.textContent = "COPIADO!";
      setTimeout(()=> copyBtn.textContent = "COPIAR",1200);
    }).catch(()=> {
      alert("Não foi possível copiar. Selecione e copie manualmente.");
    });
  });

  // Modal tutorial
  const modal = document.getElementById("modal");
  const tutorialBtn = document.getElementById("tutorialBtn");
  const closeModal = document.getElementById("closeModal");
  tutorialBtn.addEventListener("click", ()=> modal.classList.remove("hidden"));
  closeModal.addEventListener("click", ()=> modal.classList.add("hidden"));

  // Primeiro cálculo
  calc();
});