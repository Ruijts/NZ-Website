// De menukaart. Dit is de enige plek waar gerechten en prijzen staan:
// de pagina /menu/ en de gegevens voor Google worden hieruit opgebouwd.
//
// Een prijs heeft een bedrag ("12,50") of de tekst "dagprijs", met eventueel
// een woord ervoor ("half", "glas", "fles") of erachter ("per stuk", "p.p.").

/** De twee kaarten van het restaurant, in de volgorde waarin ze op de site staan. */
export const cards = {
  menu: 'Menukaart',
  drank: 'Drank- & borrelkaart',
} as const;

export interface MenuPrice {
  before?: string;
  amount: string;
  after?: string;
}

export interface MenuItem {
  name: string;
  description?: string;
  chefsChoice?: boolean;
  prices: MenuPrice[];
}

export interface MenuGroup {
  title: string;
  note?: string;
  items: MenuItem[];
}

export interface MenuPanel {
  id: string;
  label: string;
  /** Op welke kaart de rubriek staat. */
  card: keyof typeof cards;
  groups: MenuGroup[];
}

export const menu: MenuPanel[] = [
  {
    "id": "vooraf",
    "label": "Vooraf",
    "card": "menu",
    "groups": [
      {
        "title": "Starters",
        "items": [
          {
            "name": "Zeekraalbrood met zeedipjes & boter",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Zeekraalbrood",
            "prices": [
              {
                "amount": "5,50"
              }
            ]
          },
          {
            "name": "Extra ansjovisboter",
            "prices": [
              {
                "amount": "2,50"
              }
            ]
          },
          {
            "name": "Crevettes rosé uit Bretagne, 6 stuks",
            "description": "Om zelf te pellen, met mayonaise",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Kroketten",
        "items": [
          {
            "name": "Belgische garnalenkroketten, 2 stuks",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "19,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Soepen",
        "items": [
          {
            "name": "Bisque de homard",
            "description": "Bereid met kreeft, geserveerd met toast en rouille",
            "prices": [
              {
                "before": "klein",
                "amount": "9,50"
              },
              {
                "before": "normaal",
                "amount": "19,00"
              }
            ]
          },
          {
            "name": "Vissoep",
            "description": "Met een inleg van stukjes vis in uw bord. Bereid met verschillende soorten vis en schaaldieren, geserveerd met toast en rouille",
            "chefsChoice": true,
            "prices": [
              {
                "before": "klein",
                "amount": "9,50"
              },
              {
                "before": "normaal",
                "amount": "19,00"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "oesters",
    "label": "Oesters & schelpdieren",
    "card": "menu",
    "groups": [
      {
        "title": "Oesters",
        "items": [
          {
            "name": "Oesters Gillardeau",
            "description": "Van oorsprong Ierse oesters, die na 3 jaar worden overgebracht naar de oesterbanken in Marennes-Oléron",
            "prices": [
              {
                "amount": "5,50",
                "after": "per stuk"
              }
            ]
          },
          {
            "name": "Oesters gegratineerd",
            "prices": [
              {
                "amount": "6,50",
                "after": "per stuk"
              }
            ]
          },
          {
            "name": "Dagverse aanvoer",
            "description": "Vraag naar onze dagverse aanvoer van diverse soorten oesters",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          }
        ]
      },
      {
        "title": "Schelpdieren",
        "items": [
          {
            "name": "Vongole",
            "description": "Witte wijn en olie met fijne kruiden, geserveerd met zeekraalbrood om te dippen",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          },
          {
            "name": "Schaaltje gewokte schelpdieren",
            "description": "Witte wijn en olie met fijne kruiden, met zeekraalbrood om te dippen",
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Zeeuwse mosselen",
        "note": "In het seizoen. Wordt geserveerd met friet en sauzen.",
        "items": [
          {
            "name": "Gekookt",
            "description": "Gekookt in een fijne, gekruide bouillon met witte wijn",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          },
          {
            "name": "Gestoofd in knoflookroom",
            "description": "Gekookt in een fijne, gekruide bouillon met witte wijn en room",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          },
          {
            "name": "Op oosterse wijze bereid",
            "description": "Gekookt met Aziatische ingrediënten",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "voor",
    "label": "Voorgerechten",
    "card": "menu",
    "groups": [
      {
        "title": "Voorgerechten",
        "items": [
          {
            "name": "Klassieke Hollandse garnalencocktail",
            "description": "Met de echte grijze Noordzeegarnalen",
            "prices": [
              {
                "amount": "27,50"
              }
            ]
          },
          {
            "name": "Klassieke king crab cocktail",
            "description": "Fijne cocktail met knapperige sla en onze eigen mayonaise",
            "prices": [
              {
                "amount": "27,50"
              }
            ]
          },
          {
            "name": "Getoast briochebrood met gerookte paling",
            "description": "Van de ambachtelijke rokerij Jacob van Jan in Spakenburg. Supplement extra kaviaar 10,00",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "Coquilles tableau",
            "description": "3 mooie coquilles, bereid door de chef",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "NZ Special (uw keuze)",
            "description": "Verrassing van de chef",
            "prices": [
              {
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Carpaccio van rode garnalen",
            "description": "Gedrapeerd met fijne Hollandse garnalen en een limoendressing",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "Piri piri gepelde wilde Argentijnse garnalen",
            "description": "In fijne kruidenolie",
            "prices": [
              {
                "amount": "27,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Tataki, sashimi of ceviche",
        "items": [
          {
            "name": "Sashimi van verse tonijn, zalm en coquille",
            "description": "Oestersaus, wasabimayonaise en sesamdressing",
            "prices": [
              {
                "amount": "22,50"
              }
            ]
          },
          {
            "name": "Tataki van tonijn, zalm en gebrande coquille",
            "description": "Furikake-kruiden, oestersaus en sesamdressing",
            "prices": [
              {
                "amount": "23,50"
              }
            ]
          },
          {
            "name": "Ceviche",
            "description": "Diverse vis- en schaaldiersoorten met een fijne, frisse limoendressing",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vis",
    "label": "Vis",
    "card": "menu",
    "groups": [
      {
        "title": "De zee geeft wat ze heeft",
        "note": "Neem een kijkje in onze visvitrine en vraag onze medewerkers om advies. Geserveerd met seizoensgroenten en aardappelpuree of krieltjes.",
        "items": [
          {
            "name": "Schelvis",
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          },
          {
            "name": "Griet op de graat",
            "description": "Bereid met limoenboter · vanaf 2 personen",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Rode poon",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Tonijnsteak",
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          },
          {
            "name": "Rogvleugel",
            "description": "Met kappertjesroom",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          },
          {
            "name": "Zeeduivel",
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          },
          {
            "name": "Kabeljauwfilet",
            "prices": [
              {
                "amount": "39,50"
              }
            ]
          },
          {
            "name": "Scholfilet",
            "prices": [
              {
                "amount": "37,50"
              }
            ]
          },
          {
            "name": "Zalmfilet",
            "prices": [
              {
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Zeetong",
            "prices": [
              {
                "amount": "55,00"
              }
            ]
          },
          {
            "name": "Zeewolf",
            "prices": [
              {
                "amount": "42,50"
              }
            ]
          },
          {
            "name": "Wilde zeebaars",
            "prices": [
              {
                "amount": "47,50"
              }
            ]
          },
          {
            "name": "Belgische waterzooi",
            "description": "Met diverse soorten vis",
            "prices": [
              {
                "amount": "37,50"
              }
            ]
          },
          {
            "name": "Vis van de dag",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          }
        ]
      },
      {
        "title": "Fish & chips",
        "note": "Alle fish & chips worden geserveerd met salade, frietjes en ravigottesaus.",
        "items": [
          {
            "name": "Naturel",
            "description": "Krokante kabeljauwstukjes met gebakken zeekraal",
            "prices": [
              {
                "amount": "22,50"
              }
            ]
          },
          {
            "name": "Sticky kibbeling",
            "description": "Krokante kabeljauwstukjes met gebakken zeekraal, omhuld met huisgemaakte oosterse saus",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "Lekkerbek",
            "description": "Klassieke lekkerbek (staartstuk van kabeljauw) met krokante zeekraal en kappertjessaus",
            "prices": [
              {
                "amount": "23,50"
              }
            ]
          },
          {
            "name": "Crispy kabeljauw",
            "description": "Met friet en salade",
            "prices": [
              {
                "amount": "28,50"
              }
            ]
          },
          {
            "name": "Oosterse saus",
            "description": "Extra",
            "prices": [
              {
                "amount": "2,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Menu van de chef",
        "note": "Laat u verrassen door onze chef. Een menu met wat de zee vandaag te bieden heeft, met zorg voor u bereid.",
        "items": [
          {
            "name": "2 gangen",
            "prices": [
              {
                "amount": "42,50"
              }
            ]
          },
          {
            "name": "3 gangen",
            "prices": [
              {
                "amount": "62,50"
              }
            ]
          },
          {
            "name": "4 gangen",
            "prices": [
              {
                "amount": "75,00"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "schaal",
    "label": "Kreeft & plateaus",
    "card": "menu",
    "groups": [
      {
        "title": "Schaaldieren",
        "items": [
          {
            "name": "Kreeft",
            "description": "Gekookt in visbouillon en op verzoek in de oven gesauteerd met echte boter",
            "prices": [
              {
                "before": "half",
                "amount": "39,50"
              },
              {
                "before": "heel",
                "amount": "75,00"
              }
            ]
          },
          {
            "name": "Europese kreeft",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Oosterscheldekreeft",
            "description": "In het seizoen",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Alaska king crab poten",
            "description": "Gekookt in visbouillon en op verzoek in de oven gesauteerd met echte boter",
            "prices": [
              {
                "amount": "22,50",
                "after": "per 100 gram"
              }
            ]
          },
          {
            "name": "Langoustines, 6 stuks",
            "description": "Gekookt in visbouillon of in de pan met knoflook en kruiden",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Grote garnalen, 6 stuks (wild catch)",
            "description": "Gewokt met knoflook en fijne kruiden",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          }
        ]
      },
      {
        "title": "Fruits de mer",
        "items": [
          {
            "name": "Plateau fruits de mer de luxe",
            "description": "Vanaf 2 personen. 4 oesters, diverse schelpdieren, 2 grote garnalen, 2 langoustines, hele kreeft, 2 coquilles, tataki van tonijn en zalm, gewokte en gekookte Argentijnse garnalen, Hollandse garnalen, gravad lax, gerookte paling, Hollandse garnalensalade, crabsalade, rivierkreeftjes en crevettes rosé",
            "prices": [
              {
                "amount": "75,00",
                "after": "p.p."
              }
            ]
          },
          {
            "name": "Klassieke Franse bouillabaisse",
            "description": "Vanaf 2 personen, indien voorradig. Diverse stukken vis en schaaldieren die gaan zwemmen in de lekkerste vissoep. De zee geeft wat ze heeft",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "65,00",
                "after": "p.p."
              }
            ]
          },
          {
            "name": "Supplement kaviaar",
            "description": "Persian kaviaar van het huis",
            "prices": [
              {
                "amount": "45,00",
                "after": "10 gram"
              }
            ]
          }
        ]
      },
      {
        "title": "Fish Experience",
        "items": [
          {
            "name": "Visplankje",
            "description": "Diverse bereidingen van koude, gerookte en gebakken vis, met daarbij een klein soepje. Vanaf 2 personen",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "34,50",
                "after": "p.p."
              }
            ]
          },
          {
            "name": "Luxe visplank",
            "description": "Diverse bereidingen van koude gerookte vis en in roomboter gebakken vis, met daarbij een klein kreeftensoepje. Vanaf 2 personen",
            "prices": [
              {
                "amount": "67,50",
                "after": "p.p."
              }
            ]
          },
          {
            "name": "NZ Experience",
            "description": "In roomboter bereid. Vanaf 2 personen",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "65,00",
                "after": "p.p."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pasta",
    "label": "Pasta & salades",
    "card": "menu",
    "groups": [
      {
        "title": "Pasta’s",
        "items": [
          {
            "name": "Vongole",
            "description": "Witte wijn, knoflook en kruidenolie",
            "prices": [
              {
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Garnalen",
            "description": "Argentijnse garnalen met een grote garnaal bovenop de pasta",
            "prices": [
              {
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Zalm",
            "description": "Diverse bereidingen van zalm. Bereiding optioneel met room",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          },
          {
            "name": "Halve kreeft met crabravioli",
            "description": "Ravioli gevuld met crab in een Noilly Prat-saus met dille en een halve kreeft",
            "prices": [
              {
                "amount": "42,50"
              }
            ]
          },
          {
            "name": "Octopus",
            "description": "48 uur gegaard, met knoflook, peper, gember en ui",
            "prices": [
              {
                "amount": "32,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Salades",
        "items": [
          {
            "name": "Garnalen",
            "description": "Wilde Argentijnse garnalen, gewokt en gekookt, met een grote garnaal",
            "prices": [
              {
                "amount": "27,50"
              }
            ]
          },
          {
            "name": "Zalm",
            "description": "Gravad lax, warm en koud gerookte zalm van Het Vishuis uit België, met gepocheerde zalm",
            "prices": [
              {
                "amount": "27,50"
              }
            ]
          },
          {
            "name": "Tonijn",
            "description": "Diverse bereidingen van tonijn met een heerlijke dressing",
            "prices": [
              {
                "amount": "29,50"
              }
            ]
          },
          {
            "name": "Salade van de dag",
            "description": "Bereidingen van diverse vis met een heerlijke dressing; vraag onze bediening",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "broodjes",
    "label": "Broodjes",
    "card": "menu",
    "groups": [
      {
        "title": "Broodjes",
        "note": "Met onze salades, garnalen en gerookte vis.",
        "items": [
          {
            "name": "Getrancheerde gerookte paling",
            "description": "Van de ambachtelijke rokerij Jacob van Jan in Spakenburg",
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "Gerookte zalm",
            "description": "Ambachtelijk gerookt",
            "prices": [
              {
                "amount": "16,50"
              }
            ]
          },
          {
            "name": "Warmgerookte zalm",
            "description": "Ambachtelijk warmgerookt",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Hollandse garnalen",
            "description": "Met onze eigen mayonaise",
            "prices": [
              {
                "amount": "dagprijs"
              }
            ]
          },
          {
            "name": "Haring, 2 stuks",
            "description": "Met uitjes en zelfingelegde komkommertjes",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Haring speciaal, 2 stuks",
            "description": "Met uitjes, mayonaise en zelfingelegde komkommertjes",
            "prices": [
              {
                "amount": "14,50"
              }
            ]
          },
          {
            "name": "Echte crabsalade",
            "description": "Salade van echte king crab",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Tonijnsalade",
            "description": "Salade van de beste Zallo-tonijn",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Clubsandwich",
            "description": "Met onze salades, garnalen en gerookte vis",
            "chefsChoice": true,
            "prices": [
              {
                "amount": "24,50"
              }
            ]
          },
          {
            "name": "Half om half",
            "description": "Naar keuze",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Flammkuchen met gerookte zalm",
            "description": "Met spinazie en kappertjes",
            "prices": [
              {
                "amount": "19,50"
              }
            ]
          },
          {
            "name": "Flammkuchen met garnalen",
            "description": "Met een licht pittige saus van tomaat",
            "prices": [
              {
                "amount": "19,50"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "desserts",
    "label": "Desserts",
    "card": "menu",
    "groups": [
      {
        "title": "Desserts",
        "items": [
          {
            "name": "Advocaat speciaal",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Dame blanche",
            "prices": [
              {
                "amount": "11,50"
              }
            ]
          },
          {
            "name": "Crème brûlée",
            "prices": [
              {
                "amount": "11,50"
              }
            ]
          },
          {
            "name": "Dessert van de dag",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "borrel",
    "label": "Borrel",
    "card": "drank",
    "groups": [
      {
        "title": "Borrel",
        "items": [
          {
            "name": "Oesters Gillardeau",
            "prices": [
              {
                "amount": "5,50",
                "after": "per stuk"
              }
            ]
          },
          {
            "name": "Zeekraalbrood met dipjes",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Hollandse garnalenkroketjes, 6 stuks",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Brioche met paling, 1 stuk",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Garnalen piri piri",
            "description": "Wilde Argentijnse garnalen, gepeld",
            "prices": [
              {
                "amount": "14,50"
              }
            ]
          },
          {
            "name": "Crevettes rosé, 6 stuks",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Kibbeling, 6 stuks",
            "description": "Met saus en gefrituurde zeekraal",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "Sticky kibbeling, 6 stuks",
            "description": "Omhuld met huisgemaakte oosterse saus",
            "prices": [
              {
                "amount": "14,50"
              }
            ]
          },
          {
            "name": "Pankogarnalen, 6 stuks",
            "prices": [
              {
                "amount": "9,75"
              }
            ]
          },
          {
            "name": "Schaaltje octopus",
            "description": "Zacht gegaard in kruidenolie",
            "prices": [
              {
                "amount": "17,50"
              }
            ]
          },
          {
            "name": "Tataki van zalm en tonijn",
            "prices": [
              {
                "amount": "19,50"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wijn",
    "label": "Wijn",
    "card": "drank",
    "groups": [
      {
        "title": "Witte wijn",
        "items": [
          {
            "name": "Salcuta Sauvignon Blanc",
            "description": "Bloemig, fris, groene appel · Moldavië",
            "prices": [
              {
                "before": "glas",
                "amount": "6,25"
              },
              {
                "before": "fles",
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Weingut Frey Pinot Gris",
            "description": "Fris, elegant en fruitig · Duitsland, Rheinhessen",
            "prices": [
              {
                "before": "glas",
                "amount": "6,75"
              },
              {
                "before": "fles",
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Villa Wolf Pinot Gris",
            "description": "Elegant, fris en wit fruit · Duitsland, Pfalz",
            "prices": [
              {
                "before": "glas",
                "amount": "7,50"
              },
              {
                "before": "fles",
                "amount": "36,00"
              }
            ]
          },
          {
            "name": "Adalia Verdejo Toro",
            "description": "Venkel, fris, subtiel hout · Spanje, Toro",
            "prices": [
              {
                "before": "glas",
                "amount": "7,50"
              },
              {
                "before": "fles",
                "amount": "36,00"
              }
            ]
          },
          {
            "name": "Tellas Vermentino",
            "description": "Vol, geel boomfruit en fijne kruidigheid · Italië, Sardinië",
            "prices": [
              {
                "before": "glas",
                "amount": "7,75"
              },
              {
                "before": "fles",
                "amount": "37,50"
              }
            ]
          },
          {
            "name": "Le Prestige Chardonnay",
            "description": "Hout, vol, romig · Frankrijk, Rhône / Languedoc",
            "prices": [
              {
                "before": "glas",
                "amount": "9,50"
              },
              {
                "before": "fles",
                "amount": "46,00"
              }
            ]
          },
          {
            "name": "Le Fay d’Homme Muscadet",
            "description": "Witte perzik, tropisch fruit, zacht · Frankrijk, Loire",
            "prices": [
              {
                "before": "fles",
                "amount": "49,50"
              }
            ]
          },
          {
            "name": "Domaine Savary Chablis",
            "description": "Sappig, fruit en mineraalrijk · Frankrijk, Bourgogne",
            "prices": [
              {
                "before": "fles",
                "amount": "72,50"
              }
            ]
          },
          {
            "name": "Latour-Labille Meursault",
            "description": "Puur, elegant, met tonen van vanille · Frankrijk, Bourgogne",
            "prices": [
              {
                "before": "fles",
                "amount": "145,00"
              }
            ]
          }
        ]
      },
      {
        "title": "Bernardus wit",
        "items": [
          {
            "name": "Bernardus Sauvignon Blanc",
            "description": "Fris, tropisch fruit · Californië, Monterey County",
            "prices": [
              {
                "before": "glas",
                "amount": "12,00"
              },
              {
                "before": "fles",
                "amount": "58,00"
              }
            ]
          },
          {
            "name": "Bernardus Chardonnay",
            "description": "Vet, hout, vanille · Californië, Monterey County",
            "prices": [
              {
                "before": "glas",
                "amount": "13,50"
              },
              {
                "before": "fles",
                "amount": "65,00"
              }
            ]
          }
        ]
      },
      {
        "title": "Rosé",
        "items": [
          {
            "name": "Château de Berne",
            "description": "Fris, droog, bloemig · grenache, syrah, merlot · Frankrijk",
            "prices": [
              {
                "before": "glas",
                "amount": "8,50"
              },
              {
                "before": "fles",
                "amount": "42,50"
              }
            ]
          },
          {
            "name": "Salcuta Pinot Gris Blush",
            "description": "Fris, droog, bloemig · Moldavië",
            "prices": [
              {
                "before": "glas",
                "amount": "6,75"
              },
              {
                "before": "fles",
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Bernardus Cinsault Grenache",
            "description": "Fris, vol, mineraalrijk · Frankrijk, Provence",
            "prices": [
              {
                "before": "glas",
                "amount": "13,00"
              },
              {
                "before": "fles",
                "amount": "59,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Rood",
        "items": [
          {
            "name": "Salcuta Pinot Noir",
            "description": "Fruit, soepel · Moldavië",
            "prices": [
              {
                "before": "glas",
                "amount": "9,50"
              },
              {
                "before": "fles",
                "amount": "46,00"
              }
            ]
          }
        ]
      },
      {
        "title": "Mousserend",
        "items": [
          {
            "name": "Cava Pere Ventura",
            "description": "Fris, rijpe appel, mineraalrijk · Spanje, Penedès",
            "prices": [
              {
                "before": "glas",
                "amount": "8,75"
              },
              {
                "before": "fles",
                "amount": "42,50"
              }
            ]
          },
          {
            "name": "Champagne Drappier",
            "description": "Licht, vettig, fruit · Frankrijk, Champagne",
            "prices": [
              {
                "before": "glas",
                "amount": "17,50"
              },
              {
                "before": "½ fles",
                "amount": "45,00"
              },
              {
                "before": "fles",
                "amount": "90,00"
              }
            ]
          },
          {
            "name": "Champagne Bollinger",
            "description": "Toast, vanille, mineraalrijk · Frankrijk, Champagne",
            "prices": [
              {
                "before": "glas",
                "amount": "22,50"
              },
              {
                "before": "½ fles",
                "amount": "58,00"
              },
              {
                "before": "fles",
                "amount": "110,00"
              }
            ]
          }
        ]
      },
      {
        "title": "Alcoholvrij",
        "items": [
          {
            "name": "Riesling",
            "prices": [
              {
                "before": "glas",
                "amount": "6,75"
              },
              {
                "before": "fles",
                "amount": "32,50"
              }
            ]
          },
          {
            "name": "Vendôme Mademoiselle 0.0, 20 cl",
            "prices": [
              {
                "before": "fles",
                "amount": "8,75"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dranken",
    "label": "Bier, fris & koffie",
    "card": "drank",
    "groups": [
      {
        "title": "Bier van de tap",
        "items": [
          {
            "name": "Swinckels",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Swinckels, 0,5 l",
            "prices": [
              {
                "amount": "7,80"
              }
            ]
          },
          {
            "name": "Weihenstephaner, 0,3 l",
            "prices": [
              {
                "amount": "5,90"
              }
            ]
          },
          {
            "name": "Weihenstephaner, 0,5 l",
            "prices": [
              {
                "amount": "9,25"
              }
            ]
          },
          {
            "name": "Wisseltap",
            "prices": [
              {
                "amount": "vraag de bediening"
              }
            ]
          }
        ]
      },
      {
        "title": "Speciaalbier",
        "items": [
          {
            "name": "Cornet Oaked Blond",
            "prices": [
              {
                "amount": "5,50"
              }
            ]
          },
          {
            "name": "La Trappe Blond",
            "prices": [
              {
                "amount": "6,50"
              }
            ]
          },
          {
            "name": "La Trappe Dubbel",
            "prices": [
              {
                "amount": "6,50"
              }
            ]
          },
          {
            "name": "La Trappe Tripel",
            "prices": [
              {
                "amount": "6,75"
              }
            ]
          },
          {
            "name": "Le Fort Tripel",
            "prices": [
              {
                "amount": "8,25"
              }
            ]
          }
        ]
      },
      {
        "title": "0%-bieren",
        "items": [
          {
            "name": "Swinckels 0.0",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Radler 0.0",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Cornet Oaked 0.0",
            "prices": [
              {
                "amount": "6,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Water",
        "items": [
          {
            "name": "Chaudfontaine still",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Chaudfontaine sparkling",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Chaudfontaine still, 0,75 l",
            "prices": [
              {
                "amount": "6,75"
              }
            ]
          },
          {
            "name": "Chaudfontaine sparkling, 0,75 l",
            "prices": [
              {
                "amount": "6,75"
              }
            ]
          }
        ]
      },
      {
        "title": "Sappen",
        "items": [
          {
            "name": "Verse jus d’orange",
            "prices": [
              {
                "amount": "4,50"
              }
            ]
          },
          {
            "name": "Appelsap",
            "prices": [
              {
                "amount": "4,50"
              }
            ]
          },
          {
            "name": "Tomatensap",
            "prices": [
              {
                "amount": "4,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Fris",
        "items": [
          {
            "name": "Coca-Cola",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Coca-Cola Zero",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Fanta",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Sprite",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Fristi",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Cassis",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Rivella",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Fuze Tea Sparkling",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Fuze Tea Green",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Royal Bliss Tonic",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Royal Bliss Ginger Beer",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Royal Bliss Ginger Ale",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          },
          {
            "name": "Royal Bliss Bitter Lemon",
            "prices": [
              {
                "amount": "3,90"
              }
            ]
          }
        ]
      },
      {
        "title": "Koffie",
        "items": [
          {
            "name": "Koffie compleet",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Espresso",
            "prices": [
              {
                "amount": "4,00"
              }
            ]
          },
          {
            "name": "Espresso macchiato",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Dubbele espresso",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Cappuccino",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Flat white",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Koffie verkeerd",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Latte macchiato",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Decafé",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Decafé cappuccino",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          }
        ]
      },
      {
        "title": "Speciale koffie",
        "items": [
          {
            "name": "Irish coffee",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          },
          {
            "name": "French coffee",
            "prices": [
              {
                "amount": "12,50"
              }
            ]
          }
        ]
      },
      {
        "title": "Thee & chocomel",
        "items": [
          {
            "name": "Thee",
            "prices": [
              {
                "amount": "4,25"
              }
            ]
          },
          {
            "name": "Verse muntthee",
            "prices": [
              {
                "amount": "4,50"
              }
            ]
          },
          {
            "name": "Verse gemberthee",
            "prices": [
              {
                "amount": "4,50"
              }
            ]
          },
          {
            "name": "Warme chocomel",
            "prices": [
              {
                "amount": "4,75"
              }
            ]
          },
          {
            "name": "Slagroom",
            "prices": [
              {
                "amount": "0,75"
              }
            ]
          }
        ]
      }
    ]
  }
];
