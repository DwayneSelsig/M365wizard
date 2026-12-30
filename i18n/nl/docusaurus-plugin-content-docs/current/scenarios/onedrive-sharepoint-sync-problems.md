---
title: Synchronisatieproblemen met OneDrive en SharePoint-bestanden
sidebar_position: 8
roles: [EndUser, KeyUser, IT]
level: beginner
license: ""
tags: [scenario, onedrive, sharepoint, bestanden]
accent: default
prereqs: []
---

# Synchronisatieproblemen met OneDrive en SharePoint-bestanden

Je hebt de begroting opgeslagen, maar je collega ziet nog de bedragen van gisteren. **Stel eerst je lokale wijzigingen veilig.** Spreek af dat jullie even niets wijzigen terwijl je de bestanden vergelijkt.

Gedeelde documenten open ik vanuit SharePoint of Teams. Heb ik Verkenner nodig, dan maak ik een OneDrive-snelkoppeling naar de map die ik gebruik. Een hele bibliotheek synchroniseer ik alleen bij uitzondering en na goedkeuring.

## Controleer welke wijzigingen SharePoint hebben bereikt

1. Staan je laatste wijzigingen alleen op je apparaat? Sla een kopie op onder een unieke naam. Kies een goedgekeurde locatie buiten de gesynchroniseerde map. Kun je de kopie nergens veilig opslaan? Laat het bestand open en neem contact op met IT.
2. Open de bibliotheek van je team in de browser. Controleer samen de map en de bestandsnaam. Vergelijk de bedragen, opmerkingen of andere wijzigingen. In de [versiegeschiedenis](https://support.microsoft.com/nl-nl/sharepoint/data-and-lists/view-the-version-history-of-an-item-or-file-in-a-list-or-library) zie je welke versies SharePoint heeft opgeslagen en wanneer.
3. Selecteer het wolkje van OneDrive op het apparaat waarop je werkte. Controleer je werkaccount, openstaande wijzigingen en de [synchronisatiestatus of foutmeldingen](https://support.microsoft.com/nl-nl/onedrive/what-do-the-onedrive-icons-mean). Noteer de exacte melding.

:::warning[Ook je collega's kunnen het bestand kwijtraken]

Bewaar beide kopieën totdat je de inhoud hebt gecontroleerd. Aan de datum alleen zie je niet welke wijzigingen je moet bewaren. OneDrive kan [een verwijdering doorgeven](https://support.microsoft.com/nl-nl/onedrive/sync-your-computer-s-files-and-folders-with-onedrive) aan SharePoint en de apparaten van je collega's.

:::

## Wat zie je?

| Probleem | Volgende stap |
| --- | --- |
| Je wijzigingen ontbreken in SharePoint | Controleer je verbinding. Is OneDrive gepauzeerd? Kies **Synchroniseren hervatten** zodra je klaar bent om te uploaden. Controleer de bedragen opnieuw in SharePoint. Neem contact op met IT als ze nog ontbreken. |
| In beide kopieën staan andere wijzigingen | Laat de documenteigenaar beide kopieën met de auteurs bekijken. Voeg de gewenste wijzigingen samen in één bestand. Open het opnieuw in SharePoint en controleer samen de inhoud. Deel de koppeling naar het afgesproken werkbestand. |
| De bestandsnaam van de kopie bevat je computernaam | Laat IT de [opgeslagen aanmeldgegevens](https://support.microsoft.com/nl-nl/onedrive/duplicate-files-in-onedrive) controleren. |
| OneDrive toont een rode cirkel met een wit kruis | Lees de foutmelding bij het bestand. [Houdt een app het bestand open](https://support.microsoft.com/nl-nl/onedrive/troubleshoot-onedrive-error-this-file-can-t-be-synced)? Sla je werk op, sluit het bestand en controleer of de synchronisatie doorgaat. |
| OneDrive blijft [wijzigingen verwerken](https://support.microsoft.com/nl-nl/onedrive/troubleshoot-onedrive-sync-issues-stuck-on-processing-changes) | Kijk of de wachtrij korter wordt. Controleer of er een bestand openstaat, een grote upload loopt of net veel bestanden zijn verplaatst. Blijft hetzelfde bestand hangen, geef IT dan het pad en de foutmelding. |
| Een oude map verschijnt opnieuw | Controleer beide locaties op recente wijzigingen. Vraag wie de map heeft verplaatst en wie nog een bestand open had. Spreek af in welke map jullie verder werken voordat iemand weer bestanden verplaatst. |

Kun je het bestand in SharePoint niet openen? Vraag de site-eigenaar om de locatie en je toegang te controleren.

Blijven de kopieën verschillen? Geef IT dan door welk apparaat, welke app en welk account je gebruikte. Vermeld de SharePoint-koppeling, het tijdstip van je laatste wijziging en of collega's hetzelfde probleem ervaren.

Ik controleer dit voordat ik [OneDrive opnieuw instel](https://support.microsoft.com/nl-nl/onedrive/reset-onedrive). Een reset kan een probleem met de app oplossen. OneDrive voert daarna wel een volledige synchronisatie uit. Dat kan tijd kosten.

## Waardoor kopieën kunnen verschillen

Elk apparaat houdt zijn eigen wijzigingen bij. Zelfs bij persoonlijke bestanden kunnen [wijzigingen met elkaar botsen](https://support.microsoft.com/nl-nl/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint) als je op twee apparaten werkt. Een laptop kan tijdens een upload in slaapstand gaan. In een gedeelde bibliotheek kunnen collega's intussen ook bestanden bewerken en mappen verplaatsen.

### Twee mensen wijzigen de begroting

Je opent `Budget.xlsx` in een gesynchroniseerde projectmap. Je wifi- of VPN-verbinding valt weg en je kunt niet meer bij SharePoint. Je past de reiskosten aan en slaat de werkmap lokaal op. Een collega opent de werkmap in SharePoint en wijzigt de materiaalkosten. Op dat moment komen alleen de nieuwe materiaalkosten in SharePoint terecht.

Zodra je weer verbinding hebt, kan de app de wijzigingen soms [samenvoegen via cocreatie](https://support.microsoft.com/nl-nl/sharepoint/get-started-with-sharepoint/document-collaboration-and-co-authoring). Dat hangt af van de app, het bestandstype en het moment waarop de wijzigingen binnenkomen. Soms moet je zelf een conflict oplossen of een aparte kopie opslaan. Controleer beide bedragen zodra de upload klaar is. Hebben jullie hetzelfde bedrag aangepast? Spreek dan af welk bedrag klopt.

### Iemand verplaatst een map terwijl je werkt

Op je laptop staat `Budget.xlsx` nog open. Een collega verplaatst `Projects/Project A` naar `Completed/Project A`. SharePoint verwerkt de verplaatsing voordat je laptop die doorkrijgt.

Sommige apps volgen de verplaatsing. Maakt je app een nieuw bestand aan op het oude pad? Dan kunnen op beide locaties bestanden staan. Ook kan een deel van de oude mapstructuur terugkomen. Spreek vóór een grote verplaatsing af wanneer iedereen stopt met bewerken. Geef collega's tijd om bestanden op te slaan en te sluiten. Wacht tot de synchronisatie klaar is.

## Kies hoe je gedeelde bestanden opent

| Wat heb je nodig? | Mijn advies |
| --- | --- |
| Snel toegang tot een project | Voeg de SharePoint-map toe aan je favorieten in de browser of open de map vanuit Teams. |
| Een desktopapp | Probeer [Openen in app](https://support.microsoft.com/nl-nl/sharepoint/sync/open-a-onedrive-or-sharepoint-file-in-the-desktop-app-instead-of-the-browser) vanuit SharePoint. Hiervoor heb je de OneDrive-synchronisatieapp en Files On-Demand nodig. |
| Verkenner | Maak een OneDrive-snelkoppeling naar `Project A`. Een snelkoppeling kan ook [de hele bibliotheek](https://support.microsoft.com/nl-nl/onedrive/add-shortcuts-to-shared-folders-in-onedrive) omvatten. Door alleen de projectmap te kiezen, beperk je wat je synchroniseert. |
| Werken zonder internet | Kies in Windows [Altijd op dit apparaat houden](https://support.microsoft.com/nl-nl/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) voor de bestanden die je offline mag gebruiken. Wacht tot ze zijn gedownload en test vóór vertrek of je ze offline kunt openen. Een blauw wolkje betekent dat het bestand alleen online staat. |

Voor toegang via Verkenner gebruiken zowel snelkoppelingen als **Synchroniseren** de OneDrive-app. Een snelkoppeling is via je account op meerdere apparaten beschikbaar. Met **Synchroniseren** koppel je een bibliotheek aan één apparaat. [Microsoft adviseert snelkoppelingen](https://learn.microsoft.com/nl-nl/sharepoint/sharepoint-sync) en noemt betere prestaties als voordeel. Bij beide methoden kunnen offlinewijzigingen nog steeds botsen.

:::warning[Kies één methode per bibliotheek]

Je kunt [Synchroniseren en Snelkoppeling toevoegen aan Mijn bestanden niet combineren](https://learn.microsoft.com/nl-nl/troubleshoot/sharepoint/sync/cannot-sync-shortcut-folder) voor dezelfde SharePoint-bibliotheek. Dat geldt ook voor een snelkoppeling naar één map in die bibliotheek.

:::

## Als het probleem terugkomt

Laat een key user samen met IT de taak doorlopen. Melden meerdere mensen vertraging? Controleer per persoon de eigen OneDrive en de gesynchroniseerde bibliotheken. Vergelijk het totale aantal items en de langste bestandspaden met [de richtlijnen van Microsoft](https://support.microsoft.com/nl-nl/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint).

Mislukt een Excel-import terwijl beide bestanden actueel zijn? Controleer het bronpad. Dat kan naar het Windows-profiel van een collega verwijzen. Laat de applicatie-eigenaar [de verbinding en aanmelding met een tweede gebruiker testen](../admin-and-governance/migrate-file-server-to-sharepoint.md#maak-onderscheid-tussen-gebruikersdata-en-applicatiedata).

Vereist een applicatie een vast pad of exclusieve toegang? [Beoordeel dan waar de gegevens thuishoren](../admin-and-governance/migrate-file-server-to-sharepoint.md#breng-afhankelijkheden-van-werkprocessen-in-kaart). Ook een andere synchronisatieclient moet online en offline gemaakte wijzigingen op elkaar afstemmen. Test die vóór aanschaf met dezelfde bewerkingen en mapverplaatsingen. Beoordeel compatibiliteit, beveiliging, ondersteuning en licentiekosten.

## Gerelateerde gidsen

- [Samenwerken aan documenten](./collaborate-on-documents.md)
- [Downloads en gesynchroniseerde kopieën beschermen](../admin-and-governance/govern-sharing-in-sharepoint.md#bescherm-downloads-en-gesynchroniseerde-kopieën)
- [Synchronisatie testen vóór een fileservermigratie](../admin-and-governance/migrate-file-server-to-sharepoint.md#meer-situaties-voor-de-proefmigratie)
