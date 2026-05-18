import LegalLayout from '../components/LegalLayout'

const SECTIONS = [
  {
    id: 'paslauga',
    title: 'Apie paslaugą',
    body: (
      <>
        <p>
          <strong className="text-ink-900">domiuosi.lt</strong> yra verslo paslaugų užklausų platforma,
          jungianti įmones su patikrintais paslaugų tiekėjais. Mes neteikiame paslaugų patys —
          padedame surasti tinkamiausius partnerius pagal Jūsų poreikį.
        </p>
        <p>
          Šios naudojimosi sąlygos nustato santykius tarp Jūsų ir domiuosi.lt. Naudodamiesi
          Platforma, patvirtinate, kad susipažinote ir sutinkate su čia išdėstytomis nuostatomis.
        </p>
      </>
    )
  },
  {
    id: 'uzklausa',
    title: 'Užklausos pateikimas',
    body: (
      <>
        <p>
          Pateikdami užklausą įsipareigojate teikti tikslią ir teisingą informaciją. Pateikta
          informacija naudojama vertinimui ir tiekėjų atrankai.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Užklausa nesukuria pirkimo ar paslaugų užsakymo įsipareigojimo</li>
          <li>Pasiūlymai gaunami informaciniu pagrindu — sprendimą priimate Jūs</li>
          <li>Galite atšaukti užklausą bet kuriuo metu iki sutarties su tiekėju sudarymo</li>
        </ul>
      </>
    )
  },
  {
    id: 'atranka',
    title: 'Tiekėjų atranka',
    body: (
      <>
        <p>
          Tiekėjus atrenkame nešališkai, atsižvelgdami į kelis pagrindinius signalus:
          poreikio atitikimą, įmonės patirtį, klientų atsiliepimus ir kitus patikimumo rodiklius.
        </p>
        <p>
          domiuosi.lt nereklamuoja konkretaus tiekėjo ir negauna atlygio už palankesnį
          pristatymą. Atranka grindžiama tik vertinimo kriterijais.
        </p>
      </>
    )
  },
  {
    id: 'atsakomybe',
    title: 'Atsakomybė',
    body: (
      <>
        <p>
          domiuosi.lt veikia kaip tarpininkas. Sutartis dėl konkrečios paslaugos sudaroma
          tiesiogiai tarp Jūsų ir pasirinkto tiekėjo, todėl tiekėjas yra atsakingas už
          suteiktos paslaugos kokybę ir terminus.
        </p>
        <p>
          Stengiamės užtikrinti informacijos tikslumą, tačiau neatsakome už nuostolius,
          atsiradusius dėl tiekėjų veiksmų ar dėl pateiktų pasiūlymų pasirinkimo.
        </p>
      </>
    )
  },
  {
    id: 'naudojimas',
    title: 'Platformos naudojimas',
    body: (
      <>
        <p>Naudodamiesi Platforma įsipareigojate:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Neteikti melagingos ar klaidinančios informacijos</li>
          <li>Nenaudoti Platformos neteisėtiems veiksmams</li>
          <li>Nepiktnaudžiauti užklausų pateikimu (spam, automatinės užklausos)</li>
          <li>Gerbti kitų vartotojų bei tiekėjų teises</li>
        </ul>
        <p>
          Pažeidus šias nuostatas, pasiliekame teisę apriboti naudojimosi galimybę be
          atskiro įspėjimo.
        </p>
      </>
    )
  },
  {
    id: 'intelektine',
    title: 'Intelektinė nuosavybė',
    body: (
      <p>
        Visas Platformos turinys — tekstai, logotipas, dizainas, programinis kodas — yra
        domiuosi.lt nuosavybė ir saugomas pagal autorių teisių įstatymus. Kopijuoti ar platinti
        šį turinį be raštiško leidimo draudžiama.
      </p>
    )
  },
  {
    id: 'pakeitimai',
    title: 'Sąlygų pakeitimai',
    body: (
      <p>
        Pasiliekame teisę keisti šias sąlygas. Esminiai pakeitimai bus paskelbti šiame
        puslapyje, nurodant naują redagavimo datą. Toliau naudodamiesi Platforma po
        atnaujinimo, sutinkate su naująja sąlygų versija.
      </p>
    )
  },
  {
    id: 'taikytina-teise',
    title: 'Taikytina teisė',
    body: (
      <p>
        Šios sąlygos aiškinamos ir taikomos pagal Lietuvos Respublikos teisės aktus. Visus
        ginčus pirmiausia siekiame spręsti geranoriškai. Nepavykus susitarti, ginčai sprendžiami
        Lietuvos Respublikos teismuose pagal galiojantį teismingumą.
      </p>
    )
  }
]

export default function Terms() {
  return (
    <LegalLayout
      eyebrow="Teisinė informacija"
      title="Naudojimosi sąlygos"
      intro="Šios sąlygos nustato, kaip galite naudotis domiuosi.lt platforma ir kokios yra abipusės atsakomybės."
      updatedAt="2026-05-19"
      sections={SECTIONS}
    />
  )
}
