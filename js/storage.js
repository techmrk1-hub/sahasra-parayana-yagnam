/**
 * storage.js - LocalStorage & State Persistence Engine
 * Pre-loaded with RR Individual Home Chanting Pledges & Counts (58 Chanters)
 */

export const DEFAULT_STUDENT_ROSTER = [
  {
    "id": "rr-stu-1",
    "sno": 1,
    "rollNo": "RR-STU-001",
    "name": "Siva Pochimcherla",
    "mobile": "9727959925",
    "gmail": "siva.pochimcherla@gmail.com",
    "gotra": "Koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 11,
    "totalCount": 11,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 10,
        "remaining": 991
      },
      "karthika-masam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      },
      "vishnu-sahasranamam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "devi-navaratri": {
        "pledged": 51,
        "completed": 0,
        "remaining": 51
      },
      "lalitha-sahasranamam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      }
    }
  },
  {
    "id": "rr-stu-2",
    "sno": 2,
    "rollNo": "RR-STU-002",
    "name": "Madhavi Pochimcherla",
    "mobile": "5125992999",
    "gmail": "madhavi.pochimcherla@gmail.com",
    "gotra": "Koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 3,
    "totalCount": 3,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 0,
        "remaining": 1001
      },
      "karthika-masam": {
        "pledged": 101,
        "completed": 0,
        "remaining": 101
      },
      "vishnu-sahasranamam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "devi-navaratri": {
        "pledged": 101,
        "completed": 2,
        "remaining": 99
      },
      "lalitha-sahasranamam": {
        "pledged": 21,
        "completed": 1,
        "remaining": 20
      }
    }
  },
  {
    "id": "rr-stu-3",
    "sno": 3,
    "rollNo": "RR-STU-003",
    "name": "Siripurapu Srinivas",
    "mobile": "9391944044",
    "gmail": "siripurapu.srinivas@gmail.com",
    "gotra": "Gouthamasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 27,
    "totalCount": 27,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Gouthamasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 25,
        "remaining": 976
      },
      "karthika-masam": {
        "pledged": 25,
        "completed": 0,
        "remaining": 25
      },
      "vishnu-sahasranamam": {
        "pledged": 108,
        "completed": 2,
        "remaining": 106
      },
      "devi-navaratri": {
        "pledged": 25,
        "completed": 0,
        "remaining": 25
      },
      "lalitha-sahasranamam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      }
    }
  },
  {
    "id": "rr-stu-4",
    "sno": 4,
    "rollNo": "RR-STU-004",
    "name": "M V Subbaramaiah",
    "mobile": "9133779696",
    "gmail": "m.v.subbaramaiah@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 6480,
        "completed": 0,
        "remaining": 6480
      },
      "karthika-masam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "vishnu-sahasranamam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "devi-navaratri": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "lalitha-sahasranamam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      }
    }
  },
  {
    "id": "rr-stu-5",
    "sno": 5,
    "rollNo": "RR-STU-005",
    "name": "Subbalakshmi Poranki",
    "mobile": "7093342468",
    "gmail": "subbalakshmi.poranki@gmail.com",
    "gotra": "Harithasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Harithasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "vishnu-sahasranamam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "devi-navaratri": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "lalitha-sahasranamam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      }
    }
  },
  {
    "id": "rr-stu-6",
    "sno": 6,
    "rollNo": "RR-STU-006",
    "name": "Pallerla Rajeshwar Rao",
    "mobile": "8919823937",
    "gmail": "pallerla.rajeshwar.rao@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1188,
        "completed": 0,
        "remaining": 1188
      },
      "karthika-masam": {
        "pledged": 25,
        "completed": 0,
        "remaining": 25
      },
      "vishnu-sahasranamam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      },
      "devi-navaratri": {
        "pledged": 25,
        "completed": 0,
        "remaining": 25
      },
      "lalitha-sahasranamam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      }
    }
  },
  {
    "id": "rr-stu-7",
    "sno": 7,
    "rollNo": "RR-STU-007",
    "name": "Parimi Naga Indira",
    "mobile": "8977776969",
    "gmail": "parimi.naga.indira@gmail.com",
    "gotra": "Haritasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Haritasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-8",
    "sno": 8,
    "rollNo": "RR-STU-008",
    "name": "Laxman Rao Kutchalakanti",
    "mobile": "9908799850",
    "gmail": "laxman.rao.kutchalakanti@gmail.com",
    "gotra": "Mouna Bhargavasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 228,
    "totalCount": 228,
    "totalMalas": 2,
    "streak": 7,
    "sankalpa": "Gotra: Mouna Bhargavasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1008,
        "completed": 216,
        "remaining": 792
      },
      "karthika-masam": {
        "pledged": 50,
        "completed": 4,
        "remaining": 46
      },
      "vishnu-sahasranamam": {
        "pledged": 50,
        "completed": 4,
        "remaining": 46
      },
      "devi-navaratri": {
        "pledged": 50,
        "completed": 2,
        "remaining": 48
      },
      "lalitha-sahasranamam": {
        "pledged": 50,
        "completed": 2,
        "remaining": 48
      }
    }
  },
  {
    "id": "rr-stu-9",
    "sno": 9,
    "rollNo": "RR-STU-009",
    "name": "Udaya Naga Jyothi G",
    "mobile": "9966659650",
    "gmail": "udaya.naga.jyothi.g@gmail.com",
    "gotra": "Maarutla",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 2,
    "totalCount": 2,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Maarutla | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 50,
        "completed": 0,
        "remaining": 50
      },
      "vishnu-sahasranamam": {
        "pledged": 100,
        "completed": 1,
        "remaining": 99
      },
      "devi-navaratri": {
        "pledged": 50,
        "completed": 0,
        "remaining": 50
      },
      "lalitha-sahasranamam": {
        "pledged": 100,
        "completed": 1,
        "remaining": 99
      }
    }
  },
  {
    "id": "rr-stu-10",
    "sno": 10,
    "rollNo": "RR-STU-010",
    "name": "Sravanthi Adluri",
    "mobile": "7208399163",
    "gmail": "sravanthi.adluri@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 109,
    "totalCount": 109,
    "totalMalas": 1,
    "streak": 7,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 99,
        "remaining": 902
      },
      "karthika-masam": {
        "pledged": 151,
        "completed": 4,
        "remaining": 147
      },
      "vishnu-sahasranamam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      },
      "devi-navaratri": {
        "pledged": 101,
        "completed": 4,
        "remaining": 97
      },
      "lalitha-sahasranamam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      }
    }
  },
  {
    "id": "rr-stu-11",
    "sno": 11,
    "rollNo": "RR-STU-011",
    "name": "Spandana Gajawada",
    "mobile": "7372686877",
    "gmail": "spandana.gajawada@gmail.com",
    "gotra": "Srilakula",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 2,
    "totalCount": 2,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Srilakula | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      },
      "vishnu-sahasranamam": {
        "pledged": 41,
        "completed": 1,
        "remaining": 40
      },
      "devi-navaratri": {
        "pledged": 51,
        "completed": 0,
        "remaining": 51
      },
      "lalitha-sahasranamam": {
        "pledged": 41,
        "completed": 0,
        "remaining": 41
      }
    }
  },
  {
    "id": "rr-stu-12",
    "sno": 12,
    "rollNo": "RR-STU-012",
    "name": "Subbarao Gollapudi",
    "mobile": "5035935055",
    "gmail": "subbarao.gollapudi@gmail.com",
    "gotra": "Koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 50,
        "completed": 0,
        "remaining": 50
      }
    }
  },
  {
    "id": "rr-stu-13",
    "sno": 13,
    "rollNo": "RR-STU-013",
    "name": "M krishnamurthy sharma",
    "mobile": "9885665837",
    "gmail": "m.krishnamurthy.sharma@gmail.com",
    "gotra": "Aatreyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Aatreyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-14",
    "sno": 14,
    "rollNo": "RR-STU-014",
    "name": "G V H PHANI PRASAD",
    "mobile": "9866502377",
    "gmail": "g.v.h.phani.prasad@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 5558,
        "completed": 0,
        "remaining": 5558
      },
      "karthika-masam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "vishnu-sahasranamam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "devi-navaratri": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "lalitha-sahasranamam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      }
    }
  },
  {
    "id": "rr-stu-15",
    "sno": 15,
    "rollNo": "RR-STU-015",
    "name": "G VIJAYA LAXMI",
    "mobile": "9247221853",
    "gmail": "g.vijaya.laxmi@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 5558,
        "completed": 0,
        "remaining": 5558
      },
      "karthika-masam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "vishnu-sahasranamam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "devi-navaratri": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "lalitha-sahasranamam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      }
    }
  },
  {
    "id": "rr-stu-16",
    "sno": 16,
    "rollNo": "RR-STU-016",
    "name": "Rd satyanarayana murthy",
    "mobile": "9618474524",
    "gmail": "rd.satyanarayana.murthy@gmail.com",
    "gotra": "Koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 7,
    "totalCount": 7,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 9,
        "completed": 1,
        "remaining": 8
      },
      "vishnu-sahasranamam": {
        "pledged": 100,
        "completed": 6,
        "remaining": 94
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-17",
    "sno": 17,
    "rollNo": "RR-STU-017",
    "name": "Annapurna Cherukupalli",
    "mobile": "9000861535",
    "gmail": "annapurna.cherukupalli@gmail.com",
    "gotra": "Sownikasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Sownikasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 100,
        "completed": 1,
        "remaining": 99
      },
      "devi-navaratri": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "lalitha-sahasranamam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      }
    }
  },
  {
    "id": "rr-stu-18",
    "sno": 18,
    "rollNo": "RR-STU-018",
    "name": "Bommakanti Srilakshmi",
    "mobile": "9962423312",
    "gmail": "bommakanti.srilakshmi@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 50,
        "completed": 0,
        "remaining": 50
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-19",
    "sno": 19,
    "rollNo": "RR-STU-019",
    "name": "Sandhya Kutchalakanti",
    "mobile": "9032748039",
    "gmail": "sandhya.kutchalakanti@gmail.com",
    "gotra": "Mouna Bhargavasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 3,
    "totalCount": 3,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Mouna Bhargavasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 50,
        "completed": 2,
        "remaining": 48
      },
      "vishnu-sahasranamam": {
        "pledged": 50,
        "completed": 1,
        "remaining": 49
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-20",
    "sno": 20,
    "rollNo": "RR-STU-020",
    "name": "C. Nalini devi  reddy",
    "mobile": "8919040483",
    "gmail": "c..nalini.devi..reddy@gmail.com",
    "gotra": "Bhrugu maharshi",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 94,
    "totalCount": 94,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Bhrugu maharshi | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1008,
        "completed": 90,
        "remaining": 918
      },
      "karthika-masam": {
        "pledged": 108,
        "completed": 2,
        "remaining": 106
      },
      "vishnu-sahasranamam": {
        "pledged": 108,
        "completed": 2,
        "remaining": 106
      },
      "devi-navaratri": {
        "pledged": 51,
        "completed": 0,
        "remaining": 51
      },
      "lalitha-sahasranamam": {
        "pledged": 51,
        "completed": 0,
        "remaining": 51
      }
    }
  },
  {
    "id": "rr-stu-21",
    "sno": 21,
    "rollNo": "RR-STU-021",
    "name": "Vallinath Sripada",
    "mobile": "9177141449",
    "gmail": "vallinath.sripada@gmail.com",
    "gotra": "Kousikasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 11,
    "totalCount": 11,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Kousikasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 50,
        "completed": 11,
        "remaining": 39
      },
      "karthika-masam": {
        "pledged": 40,
        "completed": 0,
        "remaining": 40
      },
      "vishnu-sahasranamam": {
        "pledged": 40,
        "completed": 0,
        "remaining": 40
      },
      "devi-navaratri": {
        "pledged": 40,
        "completed": 0,
        "remaining": 40
      },
      "lalitha-sahasranamam": {
        "pledged": 40,
        "completed": 0,
        "remaining": 40
      }
    }
  },
  {
    "id": "rr-stu-22",
    "sno": 22,
    "rollNo": "RR-STU-022",
    "name": "Sravani panthangi",
    "mobile": "7981274283",
    "gmail": "sravani.panthangi@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-23",
    "sno": 23,
    "rollNo": "RR-STU-023",
    "name": "Rama devi panthangi",
    "mobile": "9391858886",
    "gmail": "rama.devi.panthangi@gmail.com",
    "gotra": "Maithreyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Maithreyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-24",
    "sno": 24,
    "rollNo": "RR-STU-024",
    "name": "Sree pavani Jinka",
    "mobile": "9440092158",
    "gmail": "sree.pavani.jinka@gmail.com",
    "gotra": "Pavana Maharishi",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Pavana Maharishi | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-25",
    "sno": 25,
    "rollNo": "RR-STU-025",
    "name": "Ramamani Tayi",
    "mobile": "918179646210",
    "gmail": "ramamani.tayi@gmail.com",
    "gotra": "Vadagarushi",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Vadagarushi | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 50,
        "completed": 1,
        "remaining": 49
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-26",
    "sno": 26,
    "rollNo": "RR-STU-026",
    "name": "Madhavi Ambadipudi",
    "mobile": "971544640409",
    "gmail": "madhavi.ambadipudi@gmail.com",
    "gotra": "Kousikasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 3,
    "totalCount": 3,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Kousikasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 25,
        "completed": 1,
        "remaining": 24
      },
      "vishnu-sahasranamam": {
        "pledged": 25,
        "completed": 1,
        "remaining": 24
      },
      "devi-navaratri": {
        "pledged": 50,
        "completed": 0,
        "remaining": 50
      },
      "lalitha-sahasranamam": {
        "pledged": 4,
        "completed": 1,
        "remaining": 3
      }
    }
  },
  {
    "id": "rr-stu-27",
    "sno": 27,
    "rollNo": "RR-STU-027",
    "name": "Mahadevabatla Nagajyothi",
    "mobile": "8074331854",
    "gmail": "mahadevabatla.nagajyothi@gmail.com",
    "gotra": "Sreevatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Sreevatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-28",
    "sno": 28,
    "rollNo": "RR-STU-028",
    "name": "Kavitha Govindu",
    "mobile": "9603405740",
    "gmail": "kavitha.govindu@gmail.com",
    "gotra": "Markandeya",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Markandeya | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-29",
    "sno": 29,
    "rollNo": "RR-STU-029",
    "name": "Sita Sundari",
    "mobile": "9959611882",
    "gmail": "sita.sundari@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-30",
    "sno": 30,
    "rollNo": "RR-STU-030",
    "name": "Puranam Supriya",
    "mobile": "9014956621",
    "gmail": "puranam.supriya@gmail.com",
    "gotra": "Sreevatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Sreevatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-31",
    "sno": 31,
    "rollNo": "RR-STU-031",
    "name": "Boorgula Suma",
    "mobile": "9618966793",
    "gmail": "boorgula.suma@gmail.com",
    "gotra": "Haritasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Haritasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-32",
    "sno": 32,
    "rollNo": "RR-STU-032",
    "name": "Sravanthi Nemmani",
    "mobile": "3097069145",
    "gmail": "sravanthi.nemmani@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-33",
    "sno": 33,
    "rollNo": "RR-STU-033",
    "name": "VenkataRaghuram Vepa",
    "mobile": "5127752518",
    "gmail": "venkataraghuram.vepa@gmail.com",
    "gotra": "Koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "vishnu-sahasranamam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "devi-navaratri": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-34",
    "sno": 34,
    "rollNo": "RR-STU-034",
    "name": "M. Radhakrishna Murthy",
    "mobile": "9440631176",
    "gmail": "m..radhakrishna.murthy@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-35",
    "sno": 35,
    "rollNo": "RR-STU-035",
    "name": "Naveen Kakarla",
    "mobile": "4128198863",
    "gmail": "naveen.kakarla@gmail.com",
    "gotra": "Devaraathasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 204,
    "totalCount": 204,
    "totalMalas": 1,
    "streak": 7,
    "sankalpa": "Gotra: Devaraathasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 200,
        "remaining": 801
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 21,
        "completed": 2,
        "remaining": 19
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 21,
        "completed": 2,
        "remaining": 19
      }
    }
  },
  {
    "id": "rr-stu-36",
    "sno": 36,
    "rollNo": "RR-STU-036",
    "name": "Chitta Nageswara sharma",
    "mobile": "9392122471",
    "gmail": "chitta.nageswara.sharma@gmail.com",
    "gotra": "Kasyapasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Kasyapasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-37",
    "sno": 37,
    "rollNo": "RR-STU-037",
    "name": "Dheeran Brahmanpally",
    "mobile": "7208399163",
    "gmail": "dheeran.brahmanpally@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 22,
    "totalCount": 22,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 501,
        "completed": 22,
        "remaining": 479
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-38",
    "sno": 38,
    "rollNo": "RR-STU-038",
    "name": "Shravan Kumar Vemuri",
    "mobile": "9177393167",
    "gmail": "shravan.kumar.vemuri@gmail.com",
    "gotra": "Haritasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Haritasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 2000,
        "completed": 0,
        "remaining": 2000
      },
      "karthika-masam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "vishnu-sahasranamam": {
        "pledged": 51,
        "completed": 0,
        "remaining": 51
      },
      "devi-navaratri": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "lalitha-sahasranamam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      }
    }
  },
  {
    "id": "rr-stu-39",
    "sno": 39,
    "rollNo": "RR-STU-039",
    "name": "Motamarri Vinod",
    "mobile": "7022663304",
    "gmail": "motamarri.vinod@gmail.com",
    "gotra": "Poulasthyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Poulasthyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      },
      "devi-navaratri": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-40",
    "sno": 40,
    "rollNo": "RR-STU-040",
    "name": "Mythreyee Ogoti",
    "mobile": "7373336134",
    "gmail": "mythreyee.ogoti@gmail.com",
    "gotra": "Devaraathasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Devaraathasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 0,
        "remaining": 1001
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-41",
    "sno": 41,
    "rollNo": "RR-STU-041",
    "name": "Turlapati Pratyusha",
    "mobile": "9505504188",
    "gmail": "turlapati.pratyusha@gmail.com",
    "gotra": "Mythravaruna",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Mythravaruna | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 501,
        "completed": 0,
        "remaining": 501
      },
      "karthika-masam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      },
      "vishnu-sahasranamam": {
        "pledged": 54,
        "completed": 0,
        "remaining": 54
      },
      "devi-navaratri": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      },
      "lalitha-sahasranamam": {
        "pledged": 21,
        "completed": 0,
        "remaining": 21
      }
    }
  },
  {
    "id": "rr-stu-42",
    "sno": 42,
    "rollNo": "RR-STU-042",
    "name": "Laxmi Gollapudi",
    "mobile": "9989777155",
    "gmail": "laxmi.gollapudi@gmail.com",
    "gotra": "budhanakula",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 7,
    "totalCount": 7,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: budhanakula | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 51,
        "completed": 2,
        "remaining": 49
      },
      "vishnu-sahasranamam": {
        "pledged": 21,
        "completed": 2,
        "remaining": 19
      },
      "devi-navaratri": {
        "pledged": 51,
        "completed": 2,
        "remaining": 49
      },
      "lalitha-sahasranamam": {
        "pledged": 21,
        "completed": 1,
        "remaining": 20
      }
    }
  },
  {
    "id": "rr-stu-43",
    "sno": 43,
    "rollNo": "RR-STU-043",
    "name": "Shilpa Kutchulakanti",
    "mobile": "6314550552",
    "gmail": "shilpa.kutchulakanti@gmail.com",
    "gotra": "Bharadwajasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Bharadwajasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 1,
        "remaining": 107
      },
      "karthika-masam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-44",
    "sno": 44,
    "rollNo": "RR-STU-044",
    "name": "Gulkota Maheshwar Rao",
    "mobile": "8074460674",
    "gmail": "gulkota.maheshwar.rao@gmail.com",
    "gotra": "Harithasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 26,
    "totalCount": 26,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Harithasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 26,
        "remaining": 82
      },
      "karthika-masam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "vishnu-sahasranamam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "devi-navaratri": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "lalitha-sahasranamam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      }
    }
  },
  {
    "id": "rr-stu-45",
    "sno": 45,
    "rollNo": "RR-STU-045",
    "name": "Dhanvin Brahmanapally",
    "mobile": "7208399163",
    "gmail": "dhanvin.brahmanapally@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 123,
    "totalCount": 123,
    "totalMalas": 1,
    "streak": 7,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 3001,
        "completed": 120,
        "remaining": 2881
      },
      "karthika-masam": {
        "pledged": 21,
        "completed": 1,
        "remaining": 20
      },
      "vishnu-sahasranamam": {
        "pledged": 1,
        "completed": 1,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 21,
        "completed": 1,
        "remaining": 20
      },
      "lalitha-sahasranamam": {
        "pledged": 1,
        "completed": 0,
        "remaining": 1
      }
    }
  },
  {
    "id": "rr-stu-46",
    "sno": 46,
    "rollNo": "RR-STU-046",
    "name": "Lalitha Jagarlapudi",
    "mobile": "9289416415",
    "gmail": "lalitha.jagarlapudi@gmail.com",
    "gotra": "Kowdinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Kowdinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 1001,
        "completed": 1,
        "remaining": 1000
      },
      "karthika-masam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      },
      "vishnu-sahasranamam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      },
      "devi-navaratri": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      },
      "lalitha-sahasranamam": {
        "pledged": 11,
        "completed": 0,
        "remaining": 11
      }
    }
  },
  {
    "id": "rr-stu-47",
    "sno": 47,
    "rollNo": "RR-STU-047",
    "name": "Usha Rani Chintala",
    "mobile": "5154221201",
    "gmail": "usha.rani.chintala@gmail.com",
    "gotra": "Kurma",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Kurma | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-48",
    "sno": 48,
    "rollNo": "RR-STU-048",
    "name": "Divya Palaparthy",
    "mobile": "6127072041",
    "gmail": "divya.palaparthy@gmail.com",
    "gotra": "Kapi",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Kapi | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-49",
    "sno": 49,
    "rollNo": "RR-STU-049",
    "name": "Madhavi Brahmabhotla",
    "mobile": "3022201484",
    "gmail": "madhavi.brahmabhotla@gmail.com",
    "gotra": "Kasyapasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Kasyapasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-50",
    "sno": 50,
    "rollNo": "RR-STU-050",
    "name": "Srinivas Ramesh Babu Yeturi",
    "mobile": "9553326200",
    "gmail": "srinivas.ramesh.babu.yeturi@gmail.com",
    "gotra": "Srivastsa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 4,
    "totalCount": 4,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Srivastsa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 2,
        "remaining": 106
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 1,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 1,
        "completed": 1,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-51",
    "sno": 51,
    "rollNo": "RR-STU-051",
    "name": "bhaskara rao jonnalagadda",
    "mobile": "9820936036",
    "gmail": "bhaskara.rao.jonnalagadda@gmail.com",
    "gotra": "Harithasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Harithasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-52",
    "sno": 52,
    "rollNo": "RR-STU-052",
    "name": "Kaladhar Brahmanapally",
    "mobile": "9727430267",
    "gmail": "kaladhar.brahmanapally@gmail.com",
    "gotra": "Srivatsasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 6,
    "totalCount": 6,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Srivatsasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 51,
        "completed": 6,
        "remaining": 45
      }
    }
  },
  {
    "id": "rr-stu-53",
    "sno": 53,
    "rollNo": "RR-STU-053",
    "name": "Bhaskar Naralasetti",
    "mobile": "9246481747",
    "gmail": "bhaskar.naralasetti@gmail.com",
    "gotra": "Janakula",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 2,
    "totalCount": 2,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: Janakula | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "karthika-masam": {
        "pledged": 100,
        "completed": 0,
        "remaining": 100
      },
      "vishnu-sahasranamam": {
        "pledged": 31,
        "completed": 1,
        "remaining": 30
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 31,
        "completed": 1,
        "remaining": 30
      }
    }
  },
  {
    "id": "rr-stu-54",
    "sno": 54,
    "rollNo": "RR-STU-054",
    "name": "anasuya",
    "mobile": "9875632416",
    "gmail": "anasuya@gmail.com",
    "gotra": "pasupula",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: pasupula | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 20,
        "completed": 0,
        "remaining": 20
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 20,
        "completed": 0,
        "remaining": 20
      }
    }
  },
  {
    "id": "rr-stu-55",
    "sno": 55,
    "rollNo": "RR-STU-055",
    "name": "pravallika devulapalli",
    "mobile": "8143686368",
    "gmail": "pravallika.devulapalli@gmail.com",
    "gotra": "koundinyasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 1,
    "totalCount": 1,
    "totalMalas": 0,
    "streak": 7,
    "sankalpa": "Gotra: koundinyasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 51,
        "completed": 1,
        "remaining": 50
      }
    }
  },
  {
    "id": "rr-stu-56",
    "sno": 56,
    "rollNo": "RR-STU-056",
    "name": "Anil Kumar Sarma Maganti",
    "mobile": "447505013410",
    "gmail": "anil.kumar.sarma.maganti@gmail.com",
    "gotra": "Harithasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Harithasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 108,
        "completed": 0,
        "remaining": 108
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-57",
    "sno": 57,
    "rollNo": "RR-STU-057",
    "name": "Shilaja Krushna",
    "mobile": "7760583999",
    "gmail": "shilaja.krushna@gmail.com",
    "gotra": "Veda Gotra",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: Veda Gotra | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  },
  {
    "id": "rr-stu-58",
    "sno": 58,
    "rollNo": "RR-STU-058",
    "name": "Cherukupalli annapurna",
    "mobile": "9000861535",
    "gmail": "cherukupalli.annapurna@gmail.com",
    "gotra": "sowmikasa",
    "batch": "RR Chanting Purnahuti 2026",
    "institution": "RR Parayana Maha Yajna",
    "todayCount": 0,
    "totalCount": 0,
    "totalMalas": 0,
    "streak": 1,
    "sankalpa": "Gotra: sowmikasa | Purnahuti Sankalpam",
    "sections": {
      "gayatri-japam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "karthika-masam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "vishnu-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "devi-navaratri": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      },
      "lalitha-sahasranamam": {
        "pledged": 0,
        "completed": 0,
        "remaining": 0
      }
    }
  }
];

export const COLLECTIVE_SECTION_TOTALS = {
  "gayatri-japam": { title: "Personal Shloka Gayatri Japam", pledged: 34616, completed: 823, remaining: 33793, schedule: "Daily Personal Sadhana" },
  "karthika-masam": { title: "Saturday 1 - Karthika Masam Stotras", pledged: 1593, completed: 20, remaining: 1573, schedule: "Saturday 1" },
  "vishnu-sahasranamam": { title: "Saturday 2 - Vishnu Sahasranamam", pledged: 1633, completed: 29, remaining: 1604, schedule: "Saturday 2" },
  "devi-navaratri": { title: "Sunday 1 - Devi Navaratri Stotras", pledged: 1455, completed: 11, remaining: 1444, schedule: "Sunday 1" },
  "lalitha-sahasranamam": { title: "Sunday 2 - Lalitha Sahasra Namam", pledged: 1303, completed: 17, remaining: 1286, schedule: "Sunday 2" }
};

const STORAGE_KEYS = {
  CURRENT_STUDENT: "vidya_current_student",
  STUDENT_ROSTER: "vidya_student_roster_rr",
  USER_LOGS: "vidya_user_logs",
  USER_SETTINGS: "vidya_user_settings",
  CUSTOM_SCRIPTURES: "vidya_custom_scriptures",
  ACTIVE_SCRIPTURE_ID: "vidya_active_scripture_id"
};

export const StorageService = {
  // 1. Student Roster Management
  getRoster() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.STUDENT_ROSTER);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Failed to load roster", e);
    }
    this.saveRoster(DEFAULT_STUDENT_ROSTER);
    return DEFAULT_STUDENT_ROSTER;
  },

  saveRoster(roster) {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT_ROSTER, JSON.stringify(roster));
    } catch (e) {
      console.error("Failed to save roster", e);
    }
  },

  resetRosterToDemo() {
    this.saveRoster(DEFAULT_STUDENT_ROSTER);
    return DEFAULT_STUDENT_ROSTER;
  },

  // Find enrolled student by Mobile, Phone, Gmail or S.No
  findEnrolledStudent(identifier) {
    if (!identifier) return null;
    const cleanStr = String(identifier).trim().toLowerCase();
    const cleanPhone = String(identifier).trim().replace(/\D/g, '');
    
    const roster = this.getRoster();
    return roster.find(student => {
      const stuPhone = String(student.mobile || "").replace(/\D/g, "");
      const stuEmail = String(student.gmail || "").toLowerCase().trim();
      const stuRoll = String(student.rollNo || "").toLowerCase().trim();
      const stuName = String(student.name || "").toLowerCase().trim();

      if (cleanPhone.length >= 7 && stuPhone && (stuPhone.endsWith(cleanPhone.slice(-10)) || cleanPhone.endsWith(stuPhone.slice(-10)) || stuPhone === cleanPhone)) {
        return true;
      }
      if (cleanStr.includes("@") && stuEmail === cleanStr) {
        return true;
      }
      if (stuRoll && stuRoll === cleanStr) {
        return true;
      }
      if (stuName && (stuName === cleanStr || stuName.startsWith(cleanStr))) {
        return true;
      }
      return false;
    });
  },

  // 2. Active Student Session
  getCurrentStudent() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_STUDENT);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  setCurrentStudent(student) {
    if (student) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_STUDENT, JSON.stringify(student));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT);
    }
  },

  updateCurrentStudentProgress(addedCount, scriptureId = null) {
    const student = this.getCurrentStudent();
    if (!student) return;

    const activeSecId = scriptureId || this.getActiveScriptureId();

    if (!student.sections) {
      student.sections = {
        "gayatri-japam": { pledged: 1000, completed: 0, remaining: 1000 },
        "karthika-masam": { pledged: 50, completed: 0, remaining: 50 },
        "vishnu-sahasranamam": { pledged: 50, completed: 0, remaining: 50 },
        "devi-navaratri": { pledged: 50, completed: 0, remaining: 50 },
        "lalitha-sahasranamam": { pledged: 50, completed: 0, remaining: 50 }
      };
    }

    if (!student.sections[activeSecId]) {
      student.sections[activeSecId] = { pledged: 108, completed: 0, remaining: 108 };
    }

    const sec = student.sections[activeSecId];
    sec.completed = Math.max(0, (sec.completed || 0) + addedCount);
    sec.remaining = Math.max(0, (sec.pledged || 0) - sec.completed);

    // Global totals
    student.todayCount = Math.max(0, (student.todayCount || 0) + addedCount);
    student.totalCount = Math.max(0, (student.totalCount || 0) + addedCount);
    student.totalMalas = Math.floor((student.totalCount || 0) / 108);

    this.setCurrentStudent(student);

    // Master roster sync
    const roster = this.getRoster();
    const idx = roster.findIndex(s => s.id === student.id || s.rollNo === student.rollNo || s.mobile === student.mobile);
    if (idx !== -1) {
      roster[idx].todayCount = student.todayCount;
      roster[idx].totalCount = student.totalCount;
      roster[idx].totalMalas = student.totalMalas;
      roster[idx].sections = student.sections;
      this.saveRoster(roster);
    }

    // Recitation history log
    this.addRecitationLog({
      timestamp: new Date().toISOString(),
      studentId: student.id,
      studentName: student.name,
      count: addedCount,
      scriptureId: activeSecId
    });
  },

  // 2. Direct Chanter Progress Update by ID (For Host / Batch Log)
  updateChanterProgressById(studentId, addedCount, topicId) {
    const roster = this.getRoster();
    const idx = roster.findIndex(s => s.id === studentId || s.mobile === studentId);
    if (idx === -1) return null;

    const student = roster[idx];
    const activeSecId = topicId || "gayatri-japam";

    if (!student.sections) {
      student.sections = {};
    }
    if (!student.sections[activeSecId]) {
      student.sections[activeSecId] = { pledged: 1000, completed: 0, remaining: 1000 };
    }

    const sec = student.sections[activeSecId];
    sec.completed = Math.max(0, (sec.completed || 0) + addedCount);
    sec.remaining = Math.max(0, (sec.pledged || 0) - sec.completed);

    student.todayCount = Math.max(0, (student.todayCount || 0) + addedCount);
    student.totalCount = Math.max(0, (student.totalCount || 0) + addedCount);
    student.totalMalas = Math.floor((student.totalCount || 0) / 108);

    roster[idx] = student;
    this.saveRoster(roster);

    const current = this.getCurrentStudent();
    if (current && (current.id === student.id || current.mobile === student.mobile)) {
      this.setCurrentStudent(student);
    }

    return student;
  },

  // 2B. New Chanter Self-Registration / Enrollment
  enrollNewStudent(data) {
    const roster = this.getRoster();
    const cleanPhone = (data.mobile || '').replace(/\D/g, '');
    
    if (!cleanPhone || cleanPhone.length < 10) {
      return { success: false, message: "Please enter a valid 10-digit WhatsApp number." };
    }

    const existing = roster.find(s => s.mobile === cleanPhone);
    if (existing) {
      return { success: true, student: existing, message: "Chanter already enrolled!" };
    }

    const maxSno = roster.reduce((max, s) => Math.max(max, s.sno || 0), 0);
    const newSno = maxSno + 1;
    const rollNo = `RR-STU-${String(newSno).padStart(3, '0')}`;
    const pledgeG = parseInt(data.pledgeGayatri || '1000', 10) || 1000;
    const nameStr = (data.name || 'New Chanter').trim();
    const gotraStr = (data.gotra || 'Veda Gotra').trim();
    const emailName = nameStr.toLowerCase().replace(/[^a-z0-9]/g, '.');

    const newStudent = {
      id: `rr-stu-${newSno}`,
      sno: newSno,
      rollNo: rollNo,
      name: nameStr,
      mobile: cleanPhone,
      gmail: data.gmail ? data.gmail.trim() : `${emailName}@gmail.com`,
      gotra: gotraStr,
      batch: "RR Chanting Purnahuti 2026",
      institution: "Raja Rajeshwari Sampradaya Pathashala",
      todayCount: 0,
      totalCount: 0,
      totalMalas: 0,
      streak: 1,
      sankalpa: `Gotra: ${gotraStr} | Purnahuti Sankalpam`,
      sections: {
        "gayatri-japam": { pledged: pledgeG, completed: 0, remaining: pledgeG },
        "karthika-masam": { pledged: 100, completed: 0, remaining: 100 },
        "vishnu-sahasranamam": { pledged: 100, completed: 0, remaining: 100 },
        "devi-navaratri": { pledged: 100, completed: 0, remaining: 100 },
        "lalitha-sahasranamam": { pledged: 100, completed: 0, remaining: 100 }
      }
    };

    roster.push(newStudent);
    this.saveRoster(roster);
    return { success: true, student: newStudent };
  },

  // 2C. Google Sheet Sync URL
  getGoogleSheetUrl() {
    const s = this.getSettings();
    return s.googleSheetUrl || "https://docs.google.com/spreadsheets/d/e/2PACX-1vQsd8mmwU1nMWPpcyXVKJetrumUCErky72x9QivMcwvNba2Xpuakr8EJ2BAoJOcpNMDKZKLdVPrtx0R/pub?output=csv";
  },

  saveGoogleSheetUrl(url) {
    const s = this.getSettings();
    s.googleSheetUrl = (url || '').trim();
    this.saveSettings(s);
  },

  // 3. Recitation History Logs
  getLogs() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_LOGS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecitationLog(logEntry) {
    const logs = this.getLogs();
    logs.unshift(logEntry);
    if (logs.length > 500) logs.pop();
    try {
      localStorage.setItem(STORAGE_KEYS.USER_LOGS, JSON.stringify(logs));
    } catch (e) {
      console.error("Failed to save log", e);
    }
  },

  // 4. Custom Scriptures
  getCustomScriptures() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_SCRIPTURES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveCustomScripture(scripture) {
    const list = this.getCustomScriptures();
    list.push(scripture);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_SCRIPTURES, JSON.stringify(list));
    } catch (e) {
      console.error("Failed to save custom scripture", e);
    }
  },

  // 4B. Host Scripture Overrides
  getEditedScriptures() {
    try {
      const data = localStorage.getItem('rr_edited_scriptures_map');
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  saveEditedScripture(scripture) {
    const map = this.getEditedScriptures();
    map[scripture.id] = scripture;
    try {
      localStorage.setItem('rr_edited_scriptures_map', JSON.stringify(map));
    } catch (e) {
      console.error("Failed to save edited scripture", e);
    }
  },

  // 5. Active Scripture ID
  getActiveScriptureId() {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_SCRIPTURE_ID) || "gayatri-japam";
  },

  setActiveScriptureId(id) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_SCRIPTURE_ID, id);
  },

  // 6. User Settings & Zoom Config
  getSettings() {
    const defaults = {
      theme: "dark",
      bellVolume: 0.7,
      tanpuraVolume: 0.4,
      bellEnabled: true,
      tanpuraEnabled: false,
      dailyTarget: 108,
      zoomMeetingUrl: "https://zoom.us/j/84210810810",
      zoomMeetingId: "842 1081 0810",
      zoomPasscode: "YAGNAM",
      zoomScheduleText: "Every Saturday & Sunday at 8:00 PM IST",
      googleSheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQsd8mmwU1nMWPpcyXVKJetrumUCErky72x9QivMcwvNba2Xpuakr8EJ2BAoJOcpNMDKZKLdVPrtx0R/pub?output=csv",
      isHostAdmin: false,
      isZoomLive: false
    };
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_SETTINGS);
      return data ? { ...defaults, ...JSON.parse(data) } : defaults;
    } catch (e) {
      return defaults;
    }
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error("Failed to save settings", e);
    }
  },

  // 7. Host / Admin Authorization
  isHostAdmin() {
    const s = this.getSettings();
    return Boolean(s.isHostAdmin);
  },

  setHostAdmin(status) {
    const s = this.getSettings();
    s.isHostAdmin = Boolean(status);
    this.saveSettings(s);
  },

  // 8. Zoom Live Broadcast Toggle Status
  isZoomLive() {
    const s = this.getSettings();
    return Boolean(s.isZoomLive);
  },

  setZoomLive(isLive) {
    const s = this.getSettings();
    s.isZoomLive = Boolean(isLive);
    this.saveSettings(s);
  },

  // 9. Host Active Group Topic Controller
  getActiveGroupTopicId() {
    return localStorage.getItem('rr_active_group_topic_id') || 'karthika-masam';
  },

  setActiveGroupTopicId(topicId) {
    localStorage.setItem('rr_active_group_topic_id', topicId);
  },

  // 10. Zoom Connection Config
  getZoomConfig() {
    const s = this.getSettings();
    return {
      url: s.zoomMeetingUrl || "https://zoom.us/j/84210810810",
      id: s.zoomMeetingId || "842 1081 0810",
      passcode: s.zoomPasscode || "YAGNAM",
      schedule: s.zoomScheduleText || "Every Saturday & Sunday at 8:00 PM IST",
      isLive: Boolean(s.isZoomLive)
    };
  },

  saveZoomConfig(url, id, passcode, schedule) {
    const s = this.getSettings();
    s.zoomMeetingUrl = url;
    s.zoomMeetingId = id;
    s.zoomPasscode = passcode;
    s.zoomScheduleText = schedule;
    this.saveSettings(s);
  }
};
