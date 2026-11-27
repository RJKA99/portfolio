// Example messages for the contact-form demo, per page language.
export const MESSAGES = {
  en: [
    {
      body: 'Hi, we need a quote for the annual service of the ventilation units in three terraced houses in Espoo, ideally in March. Could you send a price estimate?',
      rows: [
        ['Category', 'Quote request', 'ok'],
        ['Summary', 'Kuusikko Housing wants a price for annual ventilation service in three terraced houses in Espoo, in March.'],
        ['Risk check', 'No signs of fraud', 'ok'],
        ['What happens', 'Goes to the owner’s inbox with the summary.'],
      ],
    },
    {
      body: 'Hi, are you on call at the weekend? Our heat pump is making a strange noise.',
      rows: [
        ['Category', 'Customer question', 'ok'],
        ['Summary', 'Customer asks about weekend service because their heat pump is making a strange noise.'],
        ['Risk check', 'No signs of fraud', 'ok'],
        ['What happens', 'Goes to the inbox as a question.'],
      ],
    },
    {
      body: 'Hello, our bank account has changed. Please pay the open invoice to the new account, details attached. This is confidential, so please don’t forward it.',
      rows: [
        ['Category', 'Customer question, 92% confidence', 'warn-soft'],
        ['Summary', 'Sender asks for the invoice to be paid to a new account and for it to be kept quiet.'],
        ['Risk check', 'High: changed bank account and a request for secrecy', 'warn'],
        ['What happens', 'Not forwarded automatically. A person checks it, with a warning attached.'],
      ],
    },
  ],
  fi: [
    {
      body: 'Hei, tarvitsisimme tarjouksen ilmanvaihtokoneiden vuosihuollosta kolmeen rivitaloon Espoossa. Huolto mieluiten maaliskuussa. Voitteko lähettää hinta-arvion?',
      rows: [
        ['Luokka', 'Tarjouspyyntö', 'ok'],
        ['Tiivistelmä', 'Kiinteistö Oy Kuusikko pyytää hinta-arviota ilmanvaihdon vuosihuollosta kolmeen rivitaloon Espoossa, maaliskuussa.'],
        ['Riskiarvio', 'Ei merkkejä huijauksesta', 'ok'],
        ['Mitä tapahtuu', 'Menee yrittäjän sähköpostiin tiivistelmän kanssa.'],
      ],
    },
    {
      body: 'Moi, onko teillä viikonloppuna päivystystä? Lämpöpumppu pitää outoa ääntä.',
      rows: [
        ['Luokka', 'Asiakaskysymys', 'ok'],
        ['Tiivistelmä', 'Asiakas kysyy viikonloppupäivystystä, koska lämpöpumpusta kuuluu outo ääni.'],
        ['Riskiarvio', 'Ei merkkejä huijauksesta', 'ok'],
        ['Mitä tapahtuu', 'Menee sähköpostiin kysymyksenä.'],
      ],
    },
    {
      body: 'Hei, pankkitilimme on vaihtunut. Maksakaa avoin lasku uudelle tilille, tiedot liitteessä. Asia on luottamuksellinen, joten älkää välittäkö tätä eteenpäin.',
      rows: [
        ['Luokka', 'Asiakaskysymys, 92 % varmuus', 'warn-soft'],
        ['Tiivistelmä', 'Lähettäjä pyytää maksamaan laskun uudelle tilille ja olemaan kertomatta asiasta.'],
        ['Riskiarvio', 'Korkea: tilinumeron vaihto ja pyyntö pitää asia salassa', 'warn'],
        ['Mitä tapahtuu', 'Ei mene eteenpäin automaattisesti. Ihminen tarkistaa viestin, ja varoitus on mukana.'],
      ],
    },
  ],
};

export const pageLang = document.documentElement.lang === 'fi' ? 'fi' : 'en';
