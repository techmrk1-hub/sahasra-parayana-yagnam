/**
 * scriptures.js - Sacred Scriptures, Shlokas & Parayana Topics Dataset
 * Tailored for RR Individual Home Chanting Pledges & Topics
 * Vidya Parayana Student App
 */

import { StorageService } from './storage.js';

export const DEFAULT_SCRIPTURES = [
  {
    id: "gayatri-japam",
    title: "Personal Shloka Gayatri Japam",
    hindiTitle: "गायत्री जपम् एवं श्लोक साधना",
    schedule: "Daily Sadhana",
    author: "Veda Mata Gayatri (Rigveda / Yajurveda)",
    category: "Gayatri Japam",
    icon: "☀️",
    totalVerses: 108,
    defaultGoal: 1008,
    pledgeMin: 1000,
    desc: "Supreme solar Gayatri Mantra & Vedic Shlokas for memory, concentration, spiritual illumination, and Purnahuti Sankalpam.",
    sampleSanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
    verses: [
      {
        no: 1,
        label: "Gayatri Maha Mantra",
        sanskrit: "ॐ भूर्भुवः स्वः\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि\nधियो यो नः प्रचोदयात्॥",
        translit: "Oṁ bhūr bhuvaḥ svaḥ | tat savitur vareṇyaṁ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt ||",
        meaning: "We meditate upon the transcendental glory of the Divine Sun, Creator of the universe. May He inspire and guide our intellect towards truth and righteousness."
      },
      {
        no: 2,
        label: "Gayatri Dhyanam",
        sanskrit: "मुक्ताविद्रुमहेमनीलधवलच्छायैर्मुखैस्त्रीक्षणैः।\nयुक्तामिन्दुनिबद्धरत्नमुकुटां तत्त्वार्थवर्णात्मिकाम्॥",
        translit: "Muktā-vidruma-hema-nīla-dhavala-cchāyair mukhais trīkṣaṇaiḥ | yuktām indu-nibaddha-ratna-mukuṭāṁ tattvārtha-varṇātmikām ||",
        meaning: "I meditate on Mother Gayatri, resplendent with five faces of pearl, coral, gold, sapphire, and white hues, adorned with a crescent moon-jeweled crown."
      }
    ]
  },
  {
    id: "karthika-masam",
    title: "Saturday 1 - Karthika Masam Stotras",
    hindiTitle: "कार्तिक मास शिव एवं विष्णु स्तोत्राणि",
    schedule: "Saturday 1",
    author: "Maharshi Vedavyasa / Adi Shankaracharya",
    category: "Karthika Masam",
    icon: "🪔",
    totalVerses: 50,
    defaultGoal: 50,
    pledgeMin: 50,
    desc: "Auspicious Karthika Masa Shiva Stotras, Lingashtakam, Bilwashtakam, and Deepa Samarpanam prayers for removal of planetary afflictions.",
    sampleSanskrit: "त्रिदलं त्रिगुणाकारं त्रिनेत्रं च त्रियायुधम्। त्रिजन्मपापसंहारं एकबिल्वं शिवार्पणम्॥",
    verses: [
      {
        no: 1,
        label: "Bilwashtakam 1",
        sanskrit: "त्रिदलं त्रिगुणाकारं त्रिनेत्रं च त्रियायुधम्।\nत्रिजन्मपापसंहारं एकबिल्वं शिवार्पणम्॥",
        translit: "Tridalaṁ triguṇākāraṁ trinetraṁ ca triyāyudham |\ntrijanma-pāpa-saṁhāraṁ eka-bilvaṁ śivārpaṇam ||",
        meaning: "Having three leaves, representing three Gunas, like the three eyes of Lord Shiva and the Trident, destroying the sins of three births — I offer this single Bilwa leaf unto Lord Shiva."
      },
      {
        no: 2,
        label: "Lingashtakam 1",
        sanskrit: "ब्रह्ममुरारिसुरार्चितलिङ्गं निर्मलभासितशोभितलिङ्गम्।\nजन्मजदुःखविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम्॥",
        translit: "Brahma-murāri-surārcita-liṅgaṁ nirmala-bhāsita-śobhita-liṅgam |\njanmaja-duḥkha-vināśaka-liṅgaṁ tat praṇamāmi sadāśiva-liṅgam ||",
        meaning: "I bow before that Sadashiva Lingam, which is worshipped by Brahma, Vishnu, and celestial gods, pure, radiant, and the destroyer of grief born of worldly rebirth."
      }
    ]
  },
  {
    id: "vishnu-sahasranamam",
    title: "Saturday 2 - Vishnu Sahasranamam",
    hindiTitle: "श्री विष्णु सहस्रनाम स्तोत्रम्",
    schedule: "Saturday 2",
    author: "Bhishma Pitamaha / Maharshi Vedavyasa (Mahabharata)",
    category: "Vishnu Sahasranama",
    icon: "🪷",
    totalVerses: 108,
    defaultGoal: 108,
    pledgeMin: 50,
    desc: "1,008 Divine Names of Lord Maha Vishnu revealed by Bhishma on the arrow bed to Yudhisthira for ultimate peace and spiritual victory.",
    sampleSanskrit: "विश्वं विष्णुर्वषट्कारो भूतभव्यभवत्प्रभुः। भूतकृद्भूतभृद्भावो भूतात्मा भूतभावनः॥",
    verses: [
      {
        no: 1,
        label: "Shloka 1",
        sanskrit: "विश्वं विष्णुर्वषट्कारो भूतभव्यभवत्प्रभुः।\nभूतकृद्भूतभृद्भावो भूतात्मा भूतभावनः॥",
        translit: "Viśvaṁ viṣṇur-vaṣaṭkāro bhūta-bhavya-bhavat-prabhuḥ |\nbhūtakṛd-bhūtabhṛd-bhāvo bhūtātmā bhūta-bhāvanaḥ ||",
        meaning: "He who is the cosmos, all-pervading, the Vedic invocation, Lord of past, present, and future, Creator, Sustainer, the Self, and the Nourisher of all existence."
      },
      {
        no: 2,
        label: "Shloka 2",
        sanskrit: "पूतात्मा परमात्मा च मुक्तानां परमा गतिः।\nअव्ययः पुरुषः साक्षी क्षेत्रज्ञोऽक्षर एव च॥",
        translit: "Pūtātmā paramātmā ca muktānāṁ paramā gatiḥ |\navyayaḥ puruṣaḥ sākṣī kṣetrajño 'kṣara eva ca ||",
        meaning: "The pure Soul, Supreme Self, highest goal of liberated beings, immutable Purusha, eternal Witness, Knower of the field, and Imperishable One."
      }
    ]
  },
  {
    id: "devi-navaratri",
    title: "Sunday 1 - Devi Navaratri Stotras",
    hindiTitle: "देवी नवरात्रि स्तोत्राणि (सप्तशती व महिषासुरमर्दिनी)",
    schedule: "Sunday 1",
    author: "Markandeya Purana / Adi Shankaracharya",
    category: "Devi Navaratri",
    icon: "🔱",
    totalVerses: 50,
    defaultGoal: 50,
    pledgeMin: 50,
    desc: "Sacred Stotras of the Supreme Mother Durga & Chandi during Navaratri for destruction of negative energies and fearlessness.",
    sampleSanskrit: "अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दसुते। गिरिवरविन्ध्यशिरोऽधिनिवासिनि विष्णुविलासिनि जिष्णुनुते॥",
    verses: [
      {
        no: 1,
        label: "Ayi Giri Nandini (Stanza 1)",
        sanskrit: "अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दसुते।\nगिरिवरविन्ध्यशिरोऽधिनिवासिनि विष्णुविलासिनि जिष्णुनुते॥\nभगवति हे शितिकण्ठकुटुम्बिनि भूरिकुटुम्बिनि भूरिकृते।\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते॥",
        translit: "Ayi giri-nandini nandita-medini viśva-vinodini nanda-sute |\ngirivara-vindhya-śiro-'dhi-nivāsini viṣṇu-vilāsini jiṣṇu-nute ||\nbhagavati he śiti-kaṇṭha-kuṭumbini bhūri-kuṭumbini bhūri-kṛte |\njaya jaya he mahiṣāsura-mardini ramya-kapardini śaila-sute ||",
        meaning: "O Daughter of the Mountain, who gladdens the earth, rejoices the cosmos! O Slayer of the demon Mahishasura, victory to You, O Mother with charming braided hair!"
      },
      {
        no: 2,
        label: "Durga Saptashloki 1",
        sanskrit: "शिवे सर्वार्थसाधिके शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
        translit: "Śive sarvārtha-sādhike śaraṇye tryambake gauri nārāyaṇi namo 'stu te ||",
        meaning: "Salutations unto You, O Auspicious Mother Narayani, Fulfiller of all desires, the Refuge, the Three-Eyed Gauri!"
      }
    ]
  },
  {
    id: "lalitha-sahasranamam",
    title: "Sunday 2 - Lalitha Sahasra Namam",
    hindiTitle: "श्री ललिता सहस्रनाम स्तोत्रम्",
    schedule: "Sunday 2",
    author: "Vagdevatas (Brahmanda Purana - Hayagriva Agastya Samvada)",
    category: "Lalitha Sahasranama",
    icon: "🌺",
    totalVerses: 108,
    defaultGoal: 108,
    pledgeMin: 50,
    desc: "1,000 Sacred Names of Mother Sri Lalitha Maha Tripurasundari for higher consciousness, divine grace, harmony, and joy.",
    sampleSanskrit: "श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी। चिदग्निकुण्डसम्भूता देवकार्यसमुद्यता॥",
    verses: [
      {
        no: 1,
        label: "Shloka 1",
        sanskrit: "श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी।\nचिदग्निकुण्डसम्भूता देवकार्यसमुद्यता॥",
        translit: "Śrīmātā śrīmahārājñī śrīmat-siṁhāsaneśvarī |\ncidagni-kuṇḍa-sambhūtā deva-kārya-samudyatā ||",
        meaning: "Salutations to the Supreme Divine Mother, the Great Empress seated on the sacred lion-throne, born from the sacrificial fire of Pure Consciousness to accomplish the divine work."
      },
      {
        no: 2,
        label: "Shloka 2",
        sanskrit: "उद्यद्भानुसहस्राभा चतुर्बाहुसमन्विता।\nरागस्वरूपपाशाढ्या क्रोधाकाराङ्कुशोज्ज्वला॥",
        translit: "Udyad-bhānu-sahasrābhā catur-bāhu-samanvitā |\nrāga-svarūpa-pāśāḍhyā krodhākārāṅkuśojjvalā ||",
        meaning: "Radiant like thousands of rising suns, endowed with four arms, holding the divine noose of pure love and the shining goad of spiritual discernment."
      }
    ]
  },
  {
    id: "hanuman-chalisa",
    title: "Sri Hanuman Chalisa",
    hindiTitle: "श्री हनुमान चालीसा",
    schedule: "Special Parayana",
    author: "Goswami Tulsidas",
    category: "Stotram",
    icon: "🚩",
    totalVerses: 43,
    defaultGoal: 108,
    pledgeMin: 11,
    desc: "40 Chaupais for supreme courage, intellect, memory power & protection from obstacles.",
    sampleSanskrit: "श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि। बरनउँ रघुबर बिमल जसु जो दायकु फल चारि॥",
    verses: [
      {
        no: 1,
        label: "Doha 1",
        sanskrit: "श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु जो दायकु फल चारि॥",
        translit: "Śrīguru carana saroja raja nija manu mukuru sudhāri | Baranaü̃ raghubara bimala jasu jo dāyaku phala cāri ||",
        meaning: "Cleansing the mirror of my mind with the holy dust of the lotus feet of Sri Guru, I narrate the pure glory of Sri Rama, which bestows all four fruits of life."
      }
    ]
  }
];

export const ScriptureService = {
  getAllScriptures() {
    const custom = StorageService.getCustomScriptures();
    const editedMap = StorageService.getEditedScriptures();
    const base = DEFAULT_SCRIPTURES.map(sc => {
      return editedMap[sc.id] ? { ...sc, ...editedMap[sc.id] } : sc;
    });
    return [...base, ...custom];
  },

  getScriptureById(id) {
    const all = this.getAllScriptures();
    return all.find(s => s.id === id) || DEFAULT_SCRIPTURES[0];
  },

  openScriptureEditor(id) {
    const sc = this.getScriptureById(id);
    if (!sc) return;

    const modal = document.getElementById('scriptureEditorModal');
    const idIn = document.getElementById('editScriptureIdInput');
    const titleIn = document.getElementById('editScriptureTitleInput');
    const hindiIn = document.getElementById('editScriptureHindiInput');
    const scheduleIn = document.getElementById('editScriptureScheduleInput');
    const descIn = document.getElementById('editScriptureDescInput');
    const sanskritIn = document.getElementById('editScriptureSanskritInput');
    const translitIn = document.getElementById('editScriptureTranslitInput');
    const meaningIn = document.getElementById('editScriptureMeaningInput');

    if (idIn) idIn.value = sc.id;
    if (titleIn) titleIn.value = sc.title || '';
    if (hindiIn) hindiIn.value = sc.hindiTitle || '';
    if (scheduleIn) scheduleIn.value = sc.schedule || '';
    if (descIn) descIn.value = sc.desc || '';
    
    const v1 = sc.verses?.[0] || {};
    if (sanskritIn) sanskritIn.value = v1.sanskrit || sc.sampleSanskrit || '';
    if (translitIn) translitIn.value = v1.translit || '';
    if (meaningIn) meaningIn.value = v1.meaning || '';

    if (modal) modal.style.display = 'flex';
  },

  renderScripturesGrid(activeId, onSelectScripture) {
    const grid = document.getElementById('scripturesGrid');
    if (!grid) return;

    // Filter to Group Parayana Stotras (Gayatri is strictly in Individual mode)
    const scriptures = this.getAllScriptures().filter(s => s.id !== 'gayatri-japam');
    const hostActiveTopic = StorageService.getActiveGroupTopicId();
    const isHost = StorageService.isHostAdmin();
    const currentStudent = StorageService.getCurrentStudent();

    grid.innerHTML = scriptures.map(sc => {
      const isHostActive = sc.id === hostActiveTopic;
      const secData = currentStudent?.sections?.[sc.id];
      const pledged = secData?.pledged || 0;
      const completed = secData?.completed || 0;
      const remaining = secData?.remaining || 0;

      return `
        <div class="scripture-card ${isHostActive ? 'active-sankalpa host-active-border' : ''}" data-id="${sc.id}">
          <div>
            <div class="scripture-header-row">
              <span class="scripture-badge">${sc.schedule || sc.category}</span>
              ${isHostActive ? '<span class="status-badge-green">🎯 HOST ACTIVE FOR TODAY</span>' : ''}
              <span class="scripture-icon">${sc.icon || '📖'}</span>
            </div>
            <h3 class="scripture-title">${sc.title}</h3>
            <div class="scripture-hindi">${sc.hindiTitle || ''}</div>
            <p class="scripture-desc">${sc.desc}</p>

            ${currentStudent ? `
              <div class="student-section-pledge-box">
                <div class="pledge-mini-stat">
                  <span>Your Pledge</span>
                  <strong>${pledged}</strong>
                </div>
                <div class="pledge-mini-stat">
                  <span>Completed</span>
                  <strong style="color: var(--emerald-success);">${completed}</strong>
                </div>
                <div class="pledge-mini-stat">
                  <span>Remaining</span>
                  <strong style="color: var(--gold-light);">${remaining}</strong>
                </div>
              </div>
            ` : ''}
          </div>

          <div class="scripture-card-footer">
            <small style="color: var(--text-muted); font-weight: 600;">
              ${sc.totalVerses} Verses / Stanzas
            </small>
            <div style="display: flex; gap: 0.4rem; align-items: center;">
              ${isHost ? `<button type="button" class="btn-secondary-outline btn-sm edit-scripture-btn" data-id="${sc.id}">✏️ Edit</button>` : ''}
              ${isHost ? `
                <button type="button" class="btn-primary-sacred btn-sm set-host-topic-btn" data-id="${sc.id}">
                  ${isHostActive ? '✓ Active Topic' : 'Set as Active'}
                </button>
              ` : `
                <span class="status-badge-outline">${isHostActive ? '🎯 Active in Today\'s Zoom' : 'Weekend Topic'}</span>
              `}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Host Edit Events
    grid.querySelectorAll('.edit-scripture-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        this.openScriptureEditor(id);
      });
    });

    // Attach Host Set Active Topic Events
    grid.querySelectorAll('.set-host-topic-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        StorageService.setActiveGroupTopicId(id);
        this.renderScripturesGrid(id);
        window.showToast("🎯 Today's active group session topic updated!", "success");
      });
    });
  }
};
