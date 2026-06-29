// ==========================================================================
// PORTFOLIO LOGIC & INTERACTIVE EFFECTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sayt Yuklanish Ekranini O'chirish (Preloader)
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }
    });

    // Favqulodda xolatda (agar yuklanish hodisasi kechiksa) preloader ni o'chirish
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader && loader.style.display !== 'none') {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }
    }, 3000);

    // 2. Mobil Qurilmalar uchun Menyuni ochib/yopish (Hamburger)
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Menyudagi havolalardan biri bosilganda menyuni yopish
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Skroll bo'lganda Navbarni soya berish va aktiv bo'limni ko'rsatish
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const sections = document.querySelectorAll('section');
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    let skillsAnimated = false;

    const handleScrollEffects = () => {
        const scrollPos = window.scrollY + 200;

        // Navigatsiya havolalarini aktivligini belgilash
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Ko'nikmalar progress-barini skroll qilganda animatsiya bilan chiqarish
        const skillsSection = document.getElementById('skills');
        if (skillsSection && !skillsAnimated) {
            const rect = skillsSection.getBoundingClientRect();
            if (rect.top <= window.innerHeight - 100) {
                skillProgressBars.forEach(bar => {
                    const width = bar.style.width; // HTML da berilgan width qiymati
                    bar.style.width = '0%'; // vaqtincha 0 qilamiz
                    setTimeout(() => {
                        bar.style.transition = 'width 1.8s cubic-bezier(0.1, 1.0, 0.1, 1.0)';
                        bar.style.width = width; // yangi qiymatni o'rnatamiz
                    }, 120);
                });
                skillsAnimated = true;
            }
        }
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Sahifa yuklanganda bir marta ishga tushirish

    // 4. "Men haqimda" rasmi ustida 3D Tilt (burish) effekti (Mouse Move)
    const avatarWrapper = document.querySelector('.cyber-avatar-wrapper');
    if (avatarWrapper) {
        avatarWrapper.addEventListener('mousemove', (e) => {
            const rect = avatarWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left; // wrapper ichidagi sichqoncha koordinatasi
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Burish burchaklari (koeffitsiyentni kichraytirsak burilish burchagi kichrayadi)
            const rotateX = -(y - centerY) / 10;
            const rotateY = (x - centerX) / 10;

            avatarWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        });

        // Sichqoncha rasmdan chiqqanda avvalgi holatga silliq qaytarish
        avatarWrapper.addEventListener('mouseleave', () => {
            avatarWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            avatarWrapper.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });

        avatarWrapper.addEventListener('mouseenter', () => {
            avatarWrapper.style.transition = 'none'; // harakat silliq bo'lishi uchun reset qilamiz
        });
    }

    // 5. Qo'l ustidagi 3D floating ikonkalar uchun aloqa havolalari
    const tgIcon = document.querySelector('.telegram-glowing');
    const igIcon = document.querySelector('.instagram-glowing');

    if (tgIcon) {
        tgIcon.addEventListener('click', (e) => {
            e.preventDefault(); // href default harakatini to'xtatamiz
            window.open('https://t.me/o1_abduvaliyevv', '_blank');
        });
    }
    if (igIcon) {
        igIcon.addEventListener('click', (e) => {
            e.preventDefault();
            window.open('https://instagram.com/sodiqiy.ai', '_blank');
        });
    }

    // 6. Asosiy terminalda Python kodlarini ketma-ket yozish simulyatori
    const terminalBody = document.getElementById('terminalBody');
    if (terminalBody) {
        // Avvalgi statik yozuvlarni tozalab, dinamik simulyatsiyani boshlaymiz
        terminalBody.innerHTML = '';

        const terminalContent = [
            { type: 'input', text: 'import prompt_engineer_ai as agent' },
            { type: 'input', text: 'agent.initialize_core()' },
            { type: 'output', text: 'Tizimlar faollashmoqda... 🟢' },
            { type: 'input', text: 'print(agent.skills)' },
            { type: 'output', text: '["Prompting", "AI Botlar", "Instagram/Telegram AI", "Premium Web"]' },
            { type: 'input', text: 'agent.start_automation()' },
            { type: 'output', text: 'Muvaffaqiyatli: Biznesingiz endi kiber darajada ishlaydi! 🚀' }
        ];

        let lineIdx = 0;
        
        const typeLine = () => {
            if (lineIdx >= terminalContent.length) {
                // Kod yozilib tugagandan so'ng miltillovchi kursor bilan bo'sh qator yaratish
                const cursorLine = document.createElement('div');
                cursorLine.className = 'terminal-line';
                cursorLine.innerHTML = '<span class="prompt">>>></span> <span class="command typing-effect" style="width: 10px;"></span>';
                terminalBody.appendChild(cursorLine);
                return;
            }

            const item = terminalContent[lineIdx];
            const line = document.createElement('div');
            line.className = 'terminal-line';

            if (item.type === 'input') {
                line.innerHTML = `<span class="prompt">>>></span> <span class="command"></span>`;
                terminalBody.appendChild(line);
                
                const commandSpan = line.querySelector('.command');
                let charIdx = 0;
                
                const typeChar = () => {
                    if (charIdx < item.text.length) {
                        commandSpan.textContent += item.text[charIdx];
                        charIdx++;
                        setTimeout(typeChar, 35); // Harf yozilish tezligi
                    } else {
                        lineIdx++;
                        setTimeout(typeLine, 500); // Keyingi qatorgacha kutiladigan vaqt
                    }
                };
                
                typeChar();
            } else {
                line.innerHTML = `<span class="output">${item.text}</span>`;
                terminalBody.appendChild(line);
                lineIdx++;
                setTimeout(typeLine, 700); // Natijadan keyingi qatorgacha kutiladigan vaqt
            }
            
            // Terminal doim oxirgi qatorni ko'rsatishi uchun pastga tushurish
            terminalBody.scrollTop = terminalBody.scrollHeight;
        };

        // Sahifa yuklangandan 1.2 soniya o'tib terminal yozishni boshlaydi
        setTimeout(typeLine, 1200);
    }

    // 7. Aloqa formasi va Telegram bot yuborish simulyatsiyasi
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>XABAR YUBORILMOQDA...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            // Telegram API orqali jo'natish simulyatsiyasi
            setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccess.style.display = 'block';
                formSuccess.style.opacity = '0';
                formSuccess.style.transform = 'translateY(15px)';
                
                setTimeout(() => {
                    formSuccess.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
                    formSuccess.style.opacity = '1';
                    formSuccess.style.transform = 'translateY(0)';
                }, 50);
            }, 1200);
        });
    }

    // 8. AI Chatbot Yordamchisi Logikasi
    // Shaxsiy Gemini API kalitingizni shu yerga kiriting (masalan: "AIzaSy...").
    // Kalit kiritilsa, u barcha foydalanuvchilar uchun faollashadi va sozlamalar tugmasi yashiriladi.
    const GLOBAL_GEMINI_API_KEY = "AQ.Ab8RNJaRVC8VAqyNegnlWvc28cZsxrJvUudMa12BHkXLpSdaA"; 

    const aiWidgetToggle = document.getElementById('aiWidgetToggle');
    const aiChatWindow = document.getElementById('aiChatWindow');
    const aiChatClose = document.getElementById('aiChatClose');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const toggleApiSettings = document.getElementById('toggleApiSettings');
    const apiSettingsPanel = document.getElementById('apiSettingsPanel');
    const geminiApiKeyInput = document.getElementById('geminiApiKey');
    const chatChips = document.getElementById('chatChips');

    // Agar global kalit o'rnatilgan bo'lsa, sozlamalar tishli g'ildirakchasini yashiramiz
    if (GLOBAL_GEMINI_API_KEY) {
        toggleApiSettings.style.display = 'none';
    }

    // API Key ni yuklash
    if (localStorage.getItem('gemini_api_key')) {
        geminiApiKeyInput.value = localStorage.getItem('gemini_api_key');
    }

    // API Key ni saqlash (Tugma bosilganda)
    const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
    const saveStatus = document.getElementById('saveStatus');

    if (saveApiKeyBtn) {
        saveApiKeyBtn.addEventListener('click', () => {
            const keyVal = geminiApiKeyInput.value.trim();
            localStorage.setItem('gemini_api_key', keyVal);
            
            if (saveStatus) {
                saveStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Saqlandi!';
                saveStatus.classList.add('show');
                setTimeout(() => {
                    saveStatus.classList.remove('show');
                }, 2000);
            }
        });
    }

    // Chat oynasini ochish/yopish
    aiWidgetToggle.addEventListener('click', () => {
        aiChatWindow.classList.toggle('active');
        chatBody.scrollTop = chatBody.scrollHeight;
    });

    aiChatClose.addEventListener('click', () => {
        aiChatWindow.classList.remove('active');
    });

    // API sozlamalar paneli
    toggleApiSettings.addEventListener('click', () => {
        apiSettingsPanel.classList.toggle('active');
    });

    // Xabar jo'natish funksiyasi
    const sendMessage = async () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // Foydalanuvchi xabarini qo'shish
        appendMessage('user', text);
        chatInput.value = '';

        // Action chips larini o'chirish (birinchi xabardan keyin)
        if (chatChips) {
            chatChips.style.display = 'none';
        }

        // Yuklanish animatsiyasini chiqarish
        const loader = showLoader();

        try {
            const apiKey = GLOBAL_GEMINI_API_KEY || localStorage.getItem('gemini_api_key');
            let reply = '';

            if (apiKey && apiKey.startsWith('AIzaSy')) {
                // Gemini API orqali jonli javob olish
                reply = await fetchGeminiReply(text, apiKey);
            } else {
                // Mahalliy qoidalar bazasi (Local rule engine)
                reply = getLocalReply(text);
            }

            loader.remove();
            appendMessage('bot', reply);
        } catch (error) {
            console.error("AI xatolik:", error);
            loader.remove();
            appendMessage('bot', "Kechirasiz, sun'iy intellekt ulanishida xatolik yuz berdi. Internetni tekshiring yoki API kalitni qayta kiriting.");
        }
    };

    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Chips tugmalariga bosilganda avtomatik xabar jo'natish
    document.querySelectorAll('.chat-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const question = chip.textContent;
            chatInput.value = question;
            sendMessage();
        });
    });

    // Xabar qo'shish yordamchi funksiyasi
    const appendMessage = (sender, text) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${sender}`;
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    // Loader ko'rsatish
    const showLoader = () => {
        const loaderDiv = document.createElement('div');
        loaderDiv.className = 'typing-loader';
        loaderDiv.innerHTML = '<span></span><span></span><span></span>';
        chatBody.appendChild(loaderDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
        return loaderDiv;
    };

    // Gemini API chaqiruvi
    const fetchGeminiReply = async (userPrompt, apiKey) => {
        const systemInstruction = "Siz @o1_abduvaliyevv ismli 17 yoshli Prompt Engineer va AI mutaxassisining portfolio yordamchisisiz. Siz u haqidagi barcha savollarga o'zbek tilida, do'stona va professional tarzda javob berishingiz kerak. Uning mutaxassisligi: prompt engineer, AI tasvirlar, videolar, veb-sayt, AI agentlar, telegram botlar va Instagram hamda Telegramga AI ulash. U ingliz tili va matematikani o'rganmoqda, maqsadi esa kelajakda Machine Learning (ML) yo'nalishini chuqur o'rganish. U bilan Telegram @o1_abduvaliyevv yoki Instagram @sodiqiy.ai orqali bog'lanish mumkin.";
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{ text: systemInstruction }]
                },
                contents: [{
                    role: 'user',
                    parts: [{ text: userPrompt }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error("API response error");
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    };

    // Mahalliy qoidalar bo'yicha javoblar generatori
    const getLocalReply = (message) => {
        const msg = message.toLowerCase();

        if (msg.includes('yosh') || msg.includes('yoshingiz')) {
            return "Abduvaliyev hozirda 17 yoshda. Yosh bo'lishiga qaramay, AI va avtomatlashtirish texnologiyalarini premium darajada egallamoqda.";
        }
        if (msg.includes('ism') || msg.includes('ot') || msg.includes('kim')) {
            return "Ushbu portfolio egasi — Abduvaliyev. U Prompt Engineer va Sun'iy Intellekt integratsiyalari bo'yicha mutaxassis.";
        }
        if (msg.includes('mutaxassis') || msg.includes('soha') || msg.includes('prompt') || msg.includes('ingeneer')) {
            return "U Prompt Engineer (Muhandis). Sun'iy intellekt modellariga (GPT, Claude, Gemini, Midjourney) eng mukammal buyruqlarni yozish orqali yuqori aniqlikdagi natijalar va avtomatlashtirilgan kiber-tizimlar yaratib beradi.";
        }
        if (msg.includes('xizmat') || msg.includes('narx') || msg.includes('nima qila')) {
            return "U quyidagi premium xizmatlarni taklif qiladi:\n1. Prompt Engineering\n2. AI Agentlar & Botlar yaratish\n3. Instagram & Telegramga AI yordamchilarni ulash\n4. Sun'iy intellektli 3D veb-saytlar yaratish\n5. Professional AI rasm va videolar tayyorlash.";
        }
        if (msg.includes('maqsad') || msg.includes('kelajak') || msg.includes('ml')) {
            return "Uning maqsadi — to'xtab qolmaslik. Hozirda ingliz tili va matematika fanlarini mukammal o'rganib, kelajakda Machine Learning (ML) sohasini eng chuqur darajada o'rganish, Inshaalloh.";
        }
        if (msg.includes('boglan') || msg.includes('aloqa') || msg.includes('telegram') || msg.includes('instagram')) {
            return "U bilan Telegram: @o1_abduvaliyevv yoki Instagram: @sodiqiy.ai orqali to'g'ridan-to'g'ri bog'lanishingiz mumkin. Kiber kelajakni bugun quring!";
        }
        if (msg.includes('matematika') || msg.includes('ingliz')) {
            return "Matematika va Ingliz tili global miqyosda ishlash hamda kelajakda ML (Machine Learning - mashinali o'rganish) sohasining murakkab algoritmlarini o'rganish uchun zarur poydevordir.";
        }
        if (msg.includes('salom') || msg.includes('rahmat') || msg.includes('rahmat')) {
            return "Salom! Men Abduvaliyevning AI kloniman. Qanday savolingiz bor? Portfoliodan o'zingizni qiziqtirgan ma'lumotlarni so'rashingiz mumkin.";
        }

        return "Ajoyib savol! Men ushbu portfolioning sun'iy intellekt yordamchisiman. Abduvaliyevning xizmatlari, maqsadlari va ko'nikmalari haqida so'rashingiz mumkin. Yoki ixtiyoriy mavzularda haqiqiy sun'iy intellekt bilan gaplashish uchun sozlamalar bo'limidan (pastdagi tishli g'ildirakcha tugmasidan) o'z Gemini API kalitingizni ulab qo'yishingiz mumkin!";
    };
});
