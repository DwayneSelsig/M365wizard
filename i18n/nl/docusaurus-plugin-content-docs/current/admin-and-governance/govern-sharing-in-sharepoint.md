---
title: Delen in SharePoint beheren
sidebar_position: 5
roles: [KeyUser, IT]
level: intermediate
license: ""
tags: [admin, governance, sharepoint, sharing, permissions]
accent: default
prereqs: []
---

# Delen in SharePoint beheren

Bepaal per site wie mag delen voordat je de site in gebruik neemt. Spreek af met wie en via welke soorten koppelingen. Leg vast wie de toegang controleert en wanneer.

Schakel je delen overal uit, dan kan dezelfde vertraging ontstaan als bij een fileserver. Collega's moeten wachten tot iemand toegang verleent. Als iedereen alles mag delen, kunnen site-eigenaren uit het oog verliezen wie toegang heeft en waarom.

## Begin met het site- en eigenaarschapsmodel

Spreek bij centraal toegangsbeheer af wie leden mag toevoegen en verwijderen. Die verantwoordelijkheid gaat niet vanzelf mee als je bestanden vanuit Teams naar een andere SharePoint-site verplaatst. Stem het toegangsbeheer af op het type site.

- Beheer eigenaren en leden van een teamsite vooral via de gekoppelde Microsoft 365-groep of het Team.
- Gebruik voor een communicatiesite of andere site zonder Microsoft 365-groep de SharePoint-groepen Eigenaren, Leden en Bezoekers.
- Gebruik centraal beheerde Microsoft Entra-beveiligingsgroepen als een organisatieproces bepaalt wie lid mag zijn.
- Wijs minimaal twee geschikte eigenaren aan. Leg vast wie toegang en uitzonderingen op de deelregels mag goedkeuren.

Beheer een groepsgekoppelde site niet alsof deze losstaat van de Microsoft 365-groep. Gebruikers die rechtstreeks aan de SharePoint-site zijn toegevoegd, krijgen niet automatisch toegang tot de andere groepsdiensten. Bekijk [delen en machtigingen in de moderne SharePoint-ervaring](https://learn.microsoft.com/nl-nl/sharepoint/modern-experience-sharing-permissions).

## Kies een deelpatroon

```mermaid
flowchart TD
    Need{Wat is de samenwerkingsbehoefte met het hoogste risico?}
    Need -->|Breed intern| Open[Open interne samenwerking<br/>Leden delen binnen vastgestelde grenzen]
    Need -->|Beheerst intern| Controlled[Beheerst intern gebruik<br/>Eigenaren delen en keuren toegang goed]
    Need -->|Externe partners| External[Externe samenwerking<br/>Aparte site en benoemde gasten]
    Need -->|Gevoelig of gereguleerd| Sensitive[Gevoelige informatie<br/>Aparte grens en delen door alleen eigenaren]
```

| Informatiepatroon | Aanbevolen model voor lidmaatschap en delen |
| --- | --- |
| Open interne samenwerking | Laat leden delen binnen vastgestelde tenant- en sitegrenzen. Gebruik groepen en overgeërfde toegang voor de vaste doelgroep. |
| Beheerst intern gebruik | Laat eigenaren bestanden, mappen en de site delen. Stuur toegangsaanvragen naar verantwoordelijke eigenaren en gebruik benoemde groepen voor terugkerende toegang. |
| Externe samenwerking | Gebruik een aparte site met een duidelijke eigenaar. Geef de voorkeur aan benoemde ontvangers, beoordeel gasten en koppelingen, stel einddatums in en beperk waar nodig partnerdomeinen. |
| Gevoelige of gereguleerde informatie | Gebruik een aparte beveiligingsgrens, schakel extern delen uit, beperk delen tot eigenaren en voeg toepasselijke Purview- of sitetoegangsmaatregelen toe. |

Controleer de deelregels opnieuw als het doel, de doelgroep of de eigenaar van de site verandert. Doe dat ook als de informatie meer of minder gevoelig wordt.

## Pas beheersmaatregelen in lagen toe

Houd de regels zo eenvoudig dat site-eigenaren kunnen uitleggen hoe iemand toegang kreeg.

1. **Tenantinstellingen** bepalen het meest ruime deelniveau dat voor SharePoint en OneDrive beschikbaar is.
2. **Site-instellingen** kunnen strenger zijn voor extern delen, het verlopen van gasttoegang, het standaardtype koppeling en de standaardmachtiging.
3. **Lidmaatschap** geeft de vaste doelgroep toegang via Microsoft 365-groepen, SharePoint-groepen of Microsoft Entra-beveiligingsgroepen.
4. **Deelmachtigingen** bepalen of leden bestanden en mappen mogen delen of dat alleen site-eigenaren mogen delen en toegangsaanvragen verwerken.
5. **Informatiebeveiliging** kan gevoelige activiteiten classificeren, beschermen, bewaken of beperken.

Een site-instelling kan niet ruimer zijn dan de tenantinstelling. Gebruik [deelinstellingen op siteniveau](https://learn.microsoft.com/nl-nl/sharepoint/change-external-sharing-site) en [instellingen voor toegangsaanvragen](https://support.microsoft.com/nl-nl/sharepoint/sharepoint-sharing-and-permissions/set-up-and-manage-access-requests) om het gekozen patroon in te richten.

## Begrijp deelkoppelingen

| Type koppeling | Gevolg voor toegang | Belangrijkste aandachtspunt |
| --- | --- | --- |
| **Personen met bestaande toegang** | Verleent geen nieuwe toegang | Ontvangers hebben nog steeds toegang nodig via lidmaatschap of een andere machtiging. |
| **Specifieke personen** | Verleent alleen toegang aan de benoemde ontvangers | Beoordeel de benoemde toegang wanneer het werk of de relatie eindigt. |
| **Personen in uw organisatie** | Verleent toegang aan iedereen in de organisatie die de koppeling ontvangt | Een doorgestuurde koppeling kan een veel bredere interne doelgroep bereiken dan de eigenaar bedoelde. |
| **Iedereen** | Verleent anonieme toegang aan iedereen die de koppeling ontvangt | Ontvangers melden zich niet aan, waardoor toegang niet betrouwbaar aan een persoon kan worden gekoppeld. |

Kies per site het veiligste werkbare type koppeling als standaard. Dat verkleint de kans op fouten. Controleer welke andere koppelingen gebruikers kunnen kiezen voordat ze delen.

:::warning[Maak geen web van machtigingen]

Een bestand of map delen kan een uniek machtigingsbereik maken dat de bovenliggende machtigingen niet meer volgt. Gebruik bij voorkeur groepen en overgeërfde machtigingen voor terugkerende toegang. Wanneer inhoud structureel een andere doelgroep of eigenaar nodig heeft, gebruik dan een aparte site in plaats van een diepe structuur met uitzonderingen.

Bekijk Microsofts [richtlijnen voor het beheren van machtigingsbereiken](https://learn.microsoft.com/nl-nl/sharepoint/manage-permission-scope).

:::

## Scheid basis- en geavanceerde maatregelen

Gebruik eerst de basismaatregelen:

- duidelijke sitegrenzen en verantwoordelijke eigenaren;
- SharePoint-, Microsoft 365- of Microsoft Entra-groepen;
- overgeërfde machtigingen;
- delen door alleen eigenaren waar het risico dit vereist;
- toegangsaanvragen, instellingen voor extern delen en veilige koppelingsstandaarden;
- een uitzonderingsproces en geplande beoordeling.

Voeg mogelijkheden met aanvullende licentie toe wanneer risico en schaal dit rechtvaardigen:

- Microsoft Purview-gevoeligheidslabels kunnen ondersteunde site- en deelinstellingen configureren;
- Data Loss Prevention kan geconfigureerde gevoelige activiteiten registreren, waarschuwen, beperken of blokkeren;
- rapporten voor data access governance kunnen brede of directe toegang helpen vinden;
- Restricted Access Control kan vereisen dat gebruikers zowel een normale machtiging als lidmaatschap van een goedgekeurde controlegroep hebben.

Restricted Access Control vereist SharePoint Advanced Management. De maatregel kan toegang via een rechtstreekse machtiging of gedeelde koppeling blokkeren voor gebruikers buiten de goedgekeurde groep. Zoeken en Copilot respecteren deze beperking. Controleer de vereisten in de [documentatie voor Restricted Access Control](https://learn.microsoft.com/nl-nl/sharepoint/restricted-access-control).

Wijs eigenaren aan en beperk te ruime machtigingen voordat je Purview gebruikt om informatie te classificeren en te beschermen. [Gevoeligheidslabels voor groepen en sites](https://learn.microsoft.com/nl-nl/purview/sensitivity-labels-teams-groups-sites) gelden niet automatisch voor de bestanden daarin. Voor ondersteunde sites en documenten kun je met een label [een veiligere standaarddeelkoppeling instellen](https://learn.microsoft.com/nl-nl/purview/sensitivity-labels-default-sharing-link). Gebruikers kunnen nog steeds een ander type koppeling kiezen als de deelregels dat toestaan.

## Bescherm downloads en gesynchroniseerde kopieën

Als je iemands toegang tot SharePoint intrekt, kan een gedownloade kopie leesbaar blijven. Met [Files On-Demand](https://support.microsoft.com/nl-nl/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) kunnen bestanden online blijven totdat iemand ze opent. Gebruikers kunnen bestanden ook offline beschikbaar maken. Als een app een bestand opent dat alleen online staat, kan de download automatisch starten.

Sta lokale kopieën alleen toe op beheerde apparaten met versleuteling en schermvergrendeling. [Beperk de toegang vanaf onbeheerde apparaten](https://learn.microsoft.com/nl-nl/sharepoint/control-access-from-unmanaged-devices). Spreek af wat IT bij incidenten op afstand kan doen, bijvoorbeeld als iemand een apparaat verliest.

Overweeg voor gevoelige bestanden gevoeligheidslabels met versleuteling of [Endpoint DLP](https://learn.microsoft.com/nl-nl/purview/endpoint-dlp-learn-about). Met alleen classificatie bepaal je niet wie een gedownloade kopie kan openen.

Met de juiste licentie kun je [actuele SharePoint-machtigingen laten gelden voor ondersteunde bestanden](https://learn.microsoft.com/nl-nl/purview/sensitivity-labels-sharepoint-extend-permissions). Deze bibliotheekinstelling geldt wanneer gebruikers bestanden downloaden, kopiëren of verplaatsen. Ze kunnen het beveiligde bestand dan alleen openen als ze de oorspronkelijke site kunnen bereiken. Test de bestandstypen en apps die je team gebruikt, zeker als collega's offline werken.

Schakel synchronisatie niet standaard voor iedere site in. Leg vóór goedkeuring vast [welke mappen het team in Verkenner nodig heeft](../scenarios/onedrive-sharepoint-sync-problems.md) en voor welke taak. Gebruik Files On-Demand en controleer de actuele limieten voor aantallen items en padlengten. Neem het verwijderen van lokale kopieën op in de procedures voor uitdiensttreding en verloren apparaten. De [migratiegids voor fileservers](./migrate-file-server-to-sharepoint.md) bevat de operationele checklist.

## Beoordeel eigenaarschap en toegang

Leg de operationele verantwoordelijkheden vast:

- de **bedrijfseigenaar** bepaalt de bedoelde doelgroep en aanvaardbare manier van delen;
- de **site-eigenaren** beheren goedgekeurde toegang, aanvragen, koppelingen en uitzonderingen;
- **IT** configureert tenant- en sitegrenzen, rapportage, ondersteuning en escalatie;
- **identitymanagement** onderhoudt gezaghebbende identiteiten en beheerd groepslidmaatschap;
- de **informatie- of compliance-eigenaar** bepaalt aanvullende eisen voor classificatie, bescherming, bewaring en bewijs.

Bevestig op de afgesproken beoordelingsdatum:

- dat de site nog een geldig doel en minimaal twee geschikte eigenaren heeft;
- dat leden, bezoekers, gasten en rechtstreekse toegang nog gerechtvaardigd zijn;
- dat deelkoppelingen en toegangsaanvragen verantwoordelijke eigenaren hebben;
- dat unieke machtigingen en uitzonderingen nog nodig zijn;
- dat instellingen voor extern delen, koppelingsstandaarden en gevoeligheid nog bij de inhoud passen;
- dat inactieve of verouderde informatie een goedgekeurd levenscyclusbesluit heeft.

## Bereid voor op Copilot en zoeken

Microsoft 365 Copilot en zoeken in de hele organisatie respecteren bestaande machtigingen. Zij verlenen geen nieuwe toegang, maar kunnen informatie waartoe een gebruiker al toegang heeft gemakkelijker vindbaar en herbruikbaar maken.

Vind vóór een brede Copilot-uitrol eigenaarloze of inactieve sites, brede organisatietoegang, rechtstreekse machtigingen, oude koppelingen, gasten en gevoelige informatie met zwakke bescherming. Herstel eerst toegang en delen en gebruik Purview en toepasselijke SharePoint-governancemogelijkheden daarna als aanvullende waarborgen. Volg Microsofts [veilige en beheerste databasis voor Copilot](https://learn.microsoft.com/nl-nl/microsoft-365/copilot/secure-govern-copilot-foundational-deployment-guidance).

## Officiële Microsoft-documentatie

- [Delen en machtigingen in de moderne SharePoint-ervaring](https://learn.microsoft.com/nl-nl/sharepoint/modern-experience-sharing-permissions)
- [De deelinstellingen voor een site wijzigen](https://learn.microsoft.com/nl-nl/sharepoint/change-external-sharing-site)
- [Toegangsaanvragen instellen en beheren](https://support.microsoft.com/nl-nl/sharepoint/sharepoint-sharing-and-permissions/set-up-and-manage-access-requests)
- [Machtigingsbereiken in SharePoint beheren](https://learn.microsoft.com/nl-nl/sharepoint/manage-permission-scope)
- [Toegang tot SharePoint-sites beperken](https://learn.microsoft.com/nl-nl/sharepoint/restricted-access-control)
- [Gevoeligheidslabels gebruiken om de standaarddeelkoppeling te configureren](https://learn.microsoft.com/nl-nl/purview/sensitivity-labels-default-sharing-link)
- [Toegang vanaf onbeheerde apparaten beheren](https://learn.microsoft.com/nl-nl/sharepoint/control-access-from-unmanaged-devices)
- [SharePoint-machtigingen uitbreiden naar gedownloade documenten](https://learn.microsoft.com/nl-nl/purview/sensitivity-labels-sharepoint-extend-permissions)
- [Meer informatie over Endpoint Data Loss Prevention](https://learn.microsoft.com/nl-nl/purview/endpoint-dlp-learn-about)
- [Beperkingen en limieten in OneDrive en SharePoint](https://support.microsoft.com/nl-nl/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint)

## Gerelateerde gidsen

- [Machtigingen en eigenaarschap](./permissions-and-ownership.md)
- [Extern delen](./external-sharing.md)
- [Van fileserver naar SharePoint: kopiëren of opnieuw organiseren?](./migrate-file-server-to-sharepoint.md)
- [SharePoint-inhoud: sites, bibliotheken, lijsten en machtigingen](../services/sharepoint/sharepoint-content-structure.md)
- [Welke Microsoft Purview-oplossing moet je gebruiken?](../decisions/which-purview-solution-should-you-use.md)
