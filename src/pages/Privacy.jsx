import LegalLayout from '../components/LegalLayout'

const SECTIONS = [
  {
    id: 'bendrai',
    title: 'Bendrosios nuostatos',
    body: (
      <>
        <p>
          Ši privatumo politika nustato, kaip <strong className="text-ink-900">domiuosi.lt</strong> (toliau —
          „Platforma") renka, naudoja ir saugo asmens duomenis. Naudodamiesi Platforma, sutinkate
          su čia nurodytomis sąlygomis.
        </p>
        <p>
          Duomenų valdytojas — domiuosi.lt. Susisiekti galite el. paštu{' '}
          <a href="mailto:info@domiuosi.lt" className="text-brand-700 hover:underline">info@domiuosi.lt</a> arba telefonu +370 601 31453.
        </p>
      </>
    )
  },
  {
    id: 'duomenys',
    title: 'Kokie duomenys renkami',
    body: (
      <>
        <p>Užklausos formoje renkame šiuos duomenis:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Vardas ir įmonės pavadinimas</li>
          <li>Kontaktiniai duomenys (el. paštas, telefono numeris)</li>
          <li>Informacija apie paslaugų poreikį, biudžetą, terminus</li>
          <li>Įmonės dydis, miestas / regionas</li>
        </ul>
        <p>
          Taip pat automatiškai renkame techninius duomenis (IP adresas, naršyklės tipas, apsilankymo data) —
          tik tiek, kiek būtina platformos veikimui ir saugumui užtikrinti.
        </p>
      </>
    )
  },
  {
    id: 'naudojimas',
    title: 'Kaip naudojami duomenys',
    body: (
      <>
        <p>Surinkti duomenys naudojami šiems tikslams:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Įvertinti Jūsų poreikį ir parinkti tinkamiausius paslaugų tiekėjus</li>
          <li>Susisiekti dėl pateiktos užklausos</li>
          <li>Pateikti pasiūlymus, atitinkančius Jūsų reikalavimus</li>
          <li>Tobulinti Platformos paslaugas ir vartotojų patirtį</li>
        </ul>
        <p>
          Jūsų duomenys nėra parduodami trečiosioms šalims. Konkrečių tiekėjų informacija
          atskleidžiama tik su Jūsų sutikimu.
        </p>
      </>
    )
  },
  {
    id: 'saugojimas',
    title: 'Duomenų saugojimas',
    body: (
      <p>
        Asmens duomenis saugome ne ilgiau, nei būtina nurodytiems tikslams pasiekti — paprastai
        iki 24 mėnesių nuo paskutinio kontakto. Praėjus šiam terminui, duomenys automatiškai
        anonimizuojami arba ištrinami. Buhalterinių dokumentų duomenys saugomi pagal LR
        teisės aktų reikalavimus.
      </p>
    )
  },
  {
    id: 'teises',
    title: 'Jūsų teisės',
    body: (
      <>
        <p>Pagal BDAR turite šias teises:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Susipažinti su tvarkomais asmens duomenimis</li>
          <li>Reikalauti ištaisyti netikslius duomenis</li>
          <li>Reikalauti ištrinti duomenis („teisė būti pamirštam")</li>
          <li>Apriboti duomenų tvarkymą arba prieštarauti jam</li>
          <li>Perkelti duomenis kitam paslaugų teikėjui</li>
          <li>Atšaukti duotą sutikimą bet kuriuo metu</li>
        </ul>
        <p>
          Norėdami pasinaudoti šiomis teisėmis, susisiekite el. paštu{' '}
          <a href="mailto:info@domiuosi.lt" className="text-brand-700 hover:underline">info@domiuosi.lt</a>.
        </p>
      </>
    )
  },
  {
    id: 'slapukai',
    title: 'Slapukai',
    body: (
      <p>
        Platforma naudoja būtinuosius slapukus, kad užtikrintų sklandų veikimą, ir analitinius
        slapukus — tik su Jūsų sutikimu. Daugiau informacijos rasite slapukų pranešime, kuris
        rodomas pirmojo apsilankymo metu. Savo pasirinkimą galite bet kada pakeisti naršyklės
        nustatymuose.
      </p>
    )
  },
  {
    id: 'pakeitimai',
    title: 'Politikos pakeitimai',
    body: (
      <p>
        Pasiliekame teisę atnaujinti šią privatumo politiką. Esminiai pakeitimai bus paskelbti
        šiame puslapyje su nauja redagavimo data. Toliau naudodamiesi Platforma, sutinkate
        su atnaujinta versija.
      </p>
    )
  }
]

export default function Privacy() {
  return (
    <LegalLayout
      eyebrow="Teisinė informacija"
      title="Privatumo politika"
      intro="Skaidriai paaiškiname, kokius duomenis renkame, kodėl jie reikalingi ir kaip užtikriname jų saugumą."
      updatedAt="2026-05-19"
      sections={SECTIONS}
    />
  )
}
