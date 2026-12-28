async function caricaConsiglioSolare() {
  const container = document.getElementById('sun-recommendation-box');
  if (!container) return;

  container.innerHTML = `<p class="loading">Caricamento dell'orario solare in corso...</p>`;

  const lat = 41.9028;
  const lng = 12.4964;
  const url = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Errore HTTP: ${response.status}`);
    
    const data = await response.json();
    if (data.status !== 'OK') throw new Error('Risposta API non valida');

    const sunrise = new Date(data.results.sunrise);
    const sunset = new Date(data.results.sunset);
    const oraAttuale = new Date();

    const consiglio = determinaIncensoDaOrario(oraAttuale, sunrise, sunset);

    const opzioniOra = { hour: '2-digit', minute: '2-digit' };
    const oraSorgere = sunrise.toLocaleTimeString('it-IT', opzioniOra);
    const oraTramonto = sunset.toLocaleTimeString('it-IT', opzioniOra);

    container.innerHTML = `
      <div class="sun-card">
        <h3>☀️ Il Consiglio Aroma-Solare di Oggi</h3>
        <p class="sun-times">Alba: <strong>${oraSorgere}</strong> | Tramonto: <strong>${oraTramonto}</strong></p>
        <div class="recommendation-badge">
          <h4>Momento attuale: ${consiglio.fascia}</h4>
          <p><strong>Incenso consigliato:</strong> ${consiglio.incenso}</p>
          <p class="desc">${consiglio.descrizione}</p>
        </div>
        <small class="api-credit">Dati solari forniti da <a href="https://sunrise-sunset.org/" target="_blank" rel="noopener">Sunrise-Sunset API</a></small>
      </div>
    `;

  } catch (error) {
    console.error('Errore durante il recupero dei dati solari:', error);
    
    container.innerHTML = `
      <div class="sun-card-error">
        <h3>🌿 Il Consiglio del Giorno</h3>
        <p><em>Impossibile recuperare l'orario solare in tempo reale, ma ecco il nostro consiglio generale:</em></p>
        <p><strong>Incenso consigliato:</strong> Sandalo o Palo Santo (Ideale in ogni momento per ritrovare l'equilibrio).</p>
      </div>
    `;
  }
}

function determinaIncensoDaOrario(ora, alba, tramonto) {
  const t = ora.getTime();
  const tAlba = alba.getTime();
  const tTramonto = tramonto.getTime();
  const treOre = 3 * 60 * 60 * 1000;
  const unOra = 1 * 60 * 60 * 1000;

  if (t >= (tAlba - unOra) && t <= (tAlba + treOre)) {
    return {
      fascia: "Alba & Primo Mattino",
      incenso: "Agrumi o Rosmarino",
      descrizione: "Una fragranza fresca ed energizzante per stimolare il risveglio."
    };
  } else if (t > (tAlba + treOre) && t < (tTramonto - unOra)) {
    return {
      fascia: "Pomeriggio & Lavoro",
      incenso: "Sandalo o Salvia Bianca",
      descrizione: "Fragranza legnosa ed equilibrante, perfetta per la concentrazione."
    };
  } else if (t >= (tTramonto - unOra) && t <= (tTramonto + unOra)) {
    return {
      fascia: "Tramonto",
      incenso: "Palo Santo o Incenso (Boswellia)",
      descrizione: "Pienamente integrato con il calare del sole per facilitare il relax."
    };
  } else {
    return {
      fascia: "Sera & Notte",
      incenso: "Lavanda o Mirra",
      descrizione: "Aroma dolce e distensivo per accompagnare la meditazione e il riposo."
    };
  }
}

document.addEventListener('DOMContentLoaded', caricaConsiglioSolare);
