// -------------------------------------------------------------
        // 0. BUILT-IN CRISP SVG ARTWORK DATA URIS
        // -------------------------------------------------------------
        function createSvgDataUri(svgString) {
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgString.trim());
        }

        const AVATARS = {
            ploy: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                    <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
                    <rect width="200" height="200" fill="url(#g1)"/>
                    <circle cx="100" cy="78" r="36" fill="#fde68a"/>
                    <path d="M55 75 Q100 20 145 75 Q150 115 135 120 Q135 65 100 65 Q65 65 65 120 Q50 115 55 75Z" fill="#312e81"/>
                    <circle cx="88" cy="80" r="4" fill="#1e1b4b"/><circle cx="112" cy="80" r="4" fill="#1e1b4b"/>
                    <path d="M90 94 Q100 104 110 94" stroke="#be123c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
                    <path d="M40 195 C40 145 160 145 160 195" fill="#ffffff"/>
                </svg>
            `),
            may: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                    <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>
                    <rect width="200" height="200" fill="url(#g2)"/>
                    <circle cx="100" cy="78" r="36" fill="#fed7aa"/>
                    <path d="M60 72 Q100 25 140 72 L145 110 L55 110 Z" fill="#1e293b"/>
                    <circle cx="88" cy="80" r="4" fill="#0f172a"/><circle cx="112" cy="80" r="4" fill="#0f172a"/>
                    <path d="M90 94 Q100 103 110 94" stroke="#059669" stroke-width="3.5" fill="none" stroke-linecap="round"/>
                    <path d="M40 195 C40 145 160 145 160 195" fill="#ecfdf5"/>
                    <circle cx="155" cy="155" r="22" fill="#10b981" stroke="#fff" stroke-width="4"/>
                    <path d="M146 155 L152 161 L165 148" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
                </svg>
            `),
            non: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                    <defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs>
                    <rect width="200" height="200" fill="url(#g3)"/>
                    <circle cx="100" cy="80" r="35" fill="#fde68a"/>
                    <path d="M64 68 Q100 32 136 68 Q132 52 100 52 Q68 52 64 68Z" fill="#0f172a"/>
                    <rect x="76" y="73" width="18" height="12" rx="3" fill="none" stroke="#0f172a" stroke-width="3"/>
                    <rect x="106" y="73" width="18" height="12" rx="3" fill="none" stroke="#0f172a" stroke-width="3"/>
                    <line x1="94" y1="79" x2="106" y2="79" stroke="#0f172a" stroke-width="3"/>
                    <path d="M42 195 C42 145 158 145 158 195" fill="#e0f2fe"/>
                </svg>
            `),
            admin: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                    <rect width="200" height="200" fill="#1e293b"/>
                    <path d="M100 35 L155 60 V105 C155 142 100 170 100 170 C100 170 45 142 45 105 V60 Z" fill="#f59e0b" opacity="0.2" stroke="#f59e0b" stroke-width="6"/>
                    <path d="M80 102 L94 116 L122 86" stroke="#fbbf24" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `)
        };

        const PRODUCT_IMAGES = {
            popmart: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#9333ea"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg1)"/>
                    <circle cx="490" cy="70" r="90" fill="#ffffff" opacity="0.08"/>
                    <rect x="145" y="65" width="140" height="190" rx="22" fill="#fef08a" stroke="#fff" stroke-width="6"/>
                    <circle cx="215" cy="145" r="38" fill="#fda4af"/>
                    <circle cx="202" cy="140" r="5" fill="#1e1b4b"/><circle cx="228" cy="140" r="5" fill="#1e1b4b"/>
                    <path d="M202 162 Q215 152 228 162" stroke="#1e1b4b" stroke-width="4" fill="none"/>
                    <text x="215" y="225" font-family="sans-serif" font-size="16" font-weight="bold" fill="#854d0e" text-anchor="middle">BLIND BOX</text>
                    <rect x="315" y="85" width="140" height="170" rx="22" fill="#a7f3d0" stroke="#fff" stroke-width="6"/>
                    <circle cx="385" cy="155" r="34" fill="#fde68a"/>
                    <text x="385" y="220" font-family="sans-serif" font-size="15" font-weight="bold" fill="#065f46" text-anchor="middle">LIMITED EDITION</text>
                </svg>
            `),
            butterbear: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg2)"/>
                    <circle cx="235" cy="115" r="28" fill="#92400e"/><circle cx="365" cy="115" r="28" fill="#92400e"/>
                    <circle cx="300" cy="165" r="78" fill="#b45309" stroke="#fef3c7" stroke-width="6"/>
                    <ellipse cx="300" cy="182" rx="34" ry="26" fill="#fef3c7"/>
                    <circle cx="275" cy="150" r="7" fill="#1c1917"/><circle cx="325" cy="150" r="7" fill="#1c1917"/>
                    <circle cx="300" cy="174" r="8" fill="#451a03"/>
                    <rect x="200" y="255" width="200" height="38" rx="19" fill="#fffbeb"/>
                    <text x="300" y="279" font-family="sans-serif" font-size="16" font-weight="bold" fill="#92400e" text-anchor="middle">BUTTER COOKIE BOX</text>
                </svg>
            `),
            fashion: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg3)"/>
                    <path d="M245 120 C245 65 355 65 355 120" stroke="#fef3c7" stroke-width="12" fill="none" stroke-linecap="round"/>
                    <rect x="205" y="115" width="190" height="165" rx="18" fill="#fffbeb" stroke="#fde68a" stroke-width="5"/>
                    <text x="300" y="195" font-family="sans-serif" font-size="20" font-weight="bold" fill="#065f46" text-anchor="middle">CANVAS TOTE</text>
                    <text x="300" y="222" font-family="sans-serif" font-size="13" fill="#047857" text-anchor="middle">NEW COLLECTION 2026</text>
                </svg>
            `),
            beauty: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e11d48"/><stop offset="100%" stop-color="#9f1239"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg4)"/>
                    <rect x="215" y="145" width="56" height="125" rx="10" fill="#1e293b" stroke="#fda4af" stroke-width="3"/>
                    <path d="M225 145 L225 95 L261 78 L261 145 Z" fill="#fb7185"/>
                    <rect x="300" y="115" width="95" height="155" rx="18" fill="#ffe4e6" stroke="#fff" stroke-width="4"/>
                    <circle cx="347" cy="192" r="28" fill="#f43f5e"/>
                    <text x="347" y="197" font-family="sans-serif" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">BLUSH</text>
                </svg>
            `),
            gadget: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg5)"/>
                    <path d="M210 190 C210 100 390 100 390 190" stroke="#e2e8f0" stroke-width="16" fill="none" stroke-linecap="round"/>
                    <rect x="188" y="175" width="42" height="78" rx="20" fill="#38bdf8" stroke="#fff" stroke-width="4"/>
                    <rect x="370" y="175" width="42" height="78" rx="20" fill="#38bdf8" stroke="#fff" stroke-width="4"/>
                    <text x="300" y="290" font-family="sans-serif" font-size="15" font-weight="bold" fill="#bae6fd" text-anchor="middle">WIRELESS ANC HEADPHONES</text>
                </svg>
            `),
            afteryou: createSvgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
                    <defs><linearGradient id="bg6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#db2777"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs>
                    <rect width="600" height="340" fill="url(#bg6)"/>
                    <rect x="195" y="120" width="210" height="145" rx="24" fill="#fef3c7" stroke="#fff" stroke-width="5"/>
                    <path d="M195 155 Q300 185 405 155 L405 125 Q300 105 195 125 Z" fill="#fde047"/>
                    <text x="300" y="218" font-family="sans-serif" font-size="18" font-weight="bold" fill="#92400e" text-anchor="middle">BUTTER BUN SET</text>
                </svg>
            `)
        };

        // -------------------------------------------------------------
        // 1. INITIAL MOCK DATABASE STATE
        // -------------------------------------------------------------
        const INITIAL_STATE = {
            currentRole: 'customer',
            currentPage: 'login',
            currentDbTab: 'users',
            selectedStoreId: null,
            pendingCheckoutOrderId: null,
            loggedInUserId: null,
            storeFilters: {
                search: '',
                postType: 'all',
                category: 'all',
                status: 'all',
                followingOnly: false
            },
            tempNewPostImage: PRODUCT_IMAGES.popmart,

            users: [],

            stores: [],

            orders: [],

            chatMessages: [
                {
                    id: 'msg-1',
                    sender: 'shopper',
                    senderName: 'ระบบตัวกลาง BuyMeThings',
                    text: 'ยินดีต้อนรับสู่ห้องสนทนาและทำบิลฝากซื้อปลอดภัย แยกยอดค่าสินค้าและค่าฝากหิ้วอัตโนมัติ',
                    time: 'เริ่มต้น'
                }
            ],

            walletTransactions: [],

            merchantScanLogs: []
        };

        let appState = JSON.parse(JSON.stringify(INITIAL_STATE));

        function getActiveUser() {
            if (appState.loggedInUserId) {
                const found = appState.users.find(u => u.user_id === appState.loggedInUserId);
                if (found) return found;
            }
            if (appState.currentRole === 'admin') {
                return {
                    user_id: 'USR-ADMIN',
                    name: 'แอดมินระบบ (System Admin)',
                    role: 'admin',
                    email: 'admin@safehiew.th',
                    avatar: AVATARS.admin,
                    bio: 'ผู้ดูแลระบบตรวจสอบฐานข้อมูล Escrow และยืนยันตัวตนผู้รับฝาก',
                    kyc_status: 'INTERNAL_STAFF',
                    main_balance: 0,
                    followed_store_ids: []
                };
            }
            return null;
        }

        // -------------------------------------------------------------
        // 2. NAVIGATION & ROLE SWITCHING
        // -------------------------------------------------------------
        function navigateTo(pageId) {
            if (pageId === 'admin' && !adminAuthed) pageId = 'adminlogin';
            if (['wallet', 'profile', 'chat', 'payment'].includes(pageId) && !getActiveUser() && !adminAuthed) {
                pageId = 'login';
                showToast('กรุณาสมัครสมาชิกหรือเข้าสู่ระบบก่อนใช้งานเมนูนี้', 'info');
            }
            appState.currentPage = pageId;

            document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
            const target = document.getElementById(`page-${pageId}`);
            if (target) target.classList.remove('hidden');

            document.querySelectorAll('.nav-tab').forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white');
                btn.classList.add('text-slate-300');
            });
            const activeNav = document.getElementById(`nav-${pageId === 'adminlogin' ? 'admin' : pageId}`);
            if (activeNav) {
                activeNav.classList.remove('text-slate-300');
                activeNav.classList.add('bg-indigo-600', 'text-white');
            }

            renderAll();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goToSupabaseSection() {
            if (!adminAuthed) {
                navigateTo('adminlogin');
                showToast('กรุณาล็อกอินแอดมินก่อนตั้งค่า Supabase & SQL', 'info');
                return;
            }
            navigateTo('admin');
            setTimeout(() => {
                const sec = document.getElementById('admin-supabase-section');
                if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }

        function openRoleSwitchModal() {
            const user = getActiveUser();
            if (!user) {
                navigateTo('login');
                showToast('กรุณาสมัครสมาชิกหรือเข้าสู่ระบบก่อนเปลี่ยนบทบาท', 'info');
                return;
            }
            const modal = document.getElementById('role-switch-modal');
            const cBtn = document.getElementById('modal-role-btn-customer');
            const sBtn = document.getElementById('modal-role-btn-shopper');
            if (!modal || !cBtn || !sBtn) return;
            if (user.role === 'customer') {
                cBtn.className = 'w-full p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-50/60 text-left transition flex items-start gap-3';
                sBtn.className = 'w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-400 text-left transition flex items-start gap-3';
            } else {
                sBtn.className = 'w-full p-4 rounded-2xl border-2 border-emerald-600 bg-emerald-50/60 text-left transition flex items-start gap-3';
                cBtn.className = 'w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 text-left transition flex items-start gap-3';
            }
            modal.classList.remove('hidden');
            lucide.createIcons();
        }

        function closeRoleSwitchModal() {
            const modal = document.getElementById('role-switch-modal');
            if (modal) modal.classList.add('hidden');
        }

        function openTopUpModal() {
            const activeUser = getActiveUser();
            const customer = (activeUser && activeUser.role === 'customer' ? activeUser : appState.users.find(u => u.role === 'customer'));
            if (!customer) {
                showToast('ไม่พบบัญชีลูกค้าในระบบ กรุณาสมัครสมาชิกก่อน', 'error');
                return;
            }
            const input = document.getElementById('topup-amount-input');
            if (input) input.value = '1000';
            updateTopUpQrPreview();
            document.getElementById('topup-wallet-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeTopUpModal() {
            document.getElementById('topup-wallet-modal').classList.add('hidden');
        }

        function setTopUpPreset(amount) {
            const input = document.getElementById('topup-amount-input');
            if (input) {
                input.value = amount;
                updateTopUpQrPreview();
            }
        }

        function updateTopUpQrPreview() {
            const amount = parseFloat(document.getElementById('topup-amount-input')?.value) || 0;
            const label = document.getElementById('topup-qr-amount-label');
            if (label) {
                label.textContent = formatCurrency(Math.max(0, amount));
            }
        }

        async function confirmTopUpWithQr(e) {
            e.preventDefault();
            const activeUser = getActiveUser();
            const customer = (activeUser && activeUser.role === 'customer' ? activeUser : appState.users.find(u => u.role === 'customer'));
            if (!customer) {
                showToast('ไม่พบบัญชีลูกค้าในระบบ กรุณาสมัครสมาชิกก่อน', 'error');
                return;
            }
            const amount = parseFloat(document.getElementById('topup-amount-input').value) || 0;
            if (amount <= 0) {
                showToast('กรุณาระบุจำนวนเงินที่ต้องการเติมมากกว่า 0 บาท', 'error');
                return;
            }

            customer.main_balance = (customer.main_balance || 0) + amount;

            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            appState.walletTransactions.unshift({
                tx_id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                order_id: 'WALLET-TOPUP',
                type: 'QR_WALLET_TOPUP',
                bucket: 'CUSTOMER_MAIN_BALANCE',
                from_user: 'THAI_QR_PROMPTPAY',
                to_user: `${customer.user_id} (${customer.name})`,
                amount: amount,
                note: `สแกน QR เติมเงินเข้ากระเป๋าหลักสำเร็จ`,
                timestamp: timeStr
            });

            closeTopUpModal();
            renderAll();
            await pushAllToSupabase(true);
            showToast(`สแกน QR เติมเงินเข้าบัญชี ${customer.name} จำนวน ${formatCurrency(amount)} สำเร็จ!`, 'success');
        }

        async function confirmSwitchUserRole(newRole) {
            const user = getActiveUser();
            if (!user || user.role === 'admin') return;

            user.role = newRole;
            appState.currentRole = newRole;

            if (newRole === 'shopper') {
                if (user.product_scan_wallet === undefined) user.product_scan_wallet = 0;
                if (user.fee_pending_wallet === undefined) user.fee_pending_wallet = 0;
                if (user.fee_available_wallet === undefined) user.fee_available_wallet = 0;
                if (!user.kyc_verified) {
                    user.kyc_status = 'KYC_REQUIRED (รอส่งยืนยันตัวตน)';
                }
                setWalletTab('shopper', false);
            } else {
                if (user.main_balance === undefined) user.main_balance = 2000;
                setWalletTab('customer', false);
            }

            closeRoleSwitchModal();
            renderAll();
            await pushAllToSupabase(true);

            if (newRole === 'shopper' && !user.kyc_verified) {
                showToast('เปลี่ยนบทบาทเป็นผู้รับฝากหิ้วแล้ว กรุณาส่งข้อมูลยืนยันตัวตน KYC ก่อนโพสต์รับหิ้ว', 'info');
                openKycModal();
            } else {
                showToast(`เปลี่ยนบทบาทเป็น ${newRole === 'shopper' ? 'ผู้รับฝากหิ้ว (Shopper)' : 'ผู้ฝากซื้อสินค้า (Customer)'} เรียบร้อยแล้ว`, 'success');
            }
        }

        function isShopperKycApproved(user) {
            if (!user) return false;
            return Boolean(user.kyc_verified === true && user.kyc_status && user.kyc_status.includes('KYC_VERIFIED'));
        }

        function isShopperKycPending(user) {
            if (!user) return false;
            return Boolean(!user.kyc_verified && user.kyc_status && user.kyc_status.includes('KYC_PENDING'));
        }

        let tempKycDocImage = '';

        function openKycModal() {
            const user = getActiveUser();
            if (!user) return;
            document.getElementById('kyc-fullname').value = user.kyc_fullname || user.name || '';
            document.getElementById('kyc-id-number').value = user.kyc_id_number || '';
            document.getElementById('kyc-bank-name').value = user.kyc_bank_name || '';
            document.getElementById('kyc-bank-account').value = user.kyc_bank_account || '';
            const preview = document.getElementById('kyc-doc-preview');
            if (user.kyc_doc_image) {
                tempKycDocImage = user.kyc_doc_image;
                preview.src = user.kyc_doc_image;
                preview.classList.remove('hidden');
            } else {
                tempKycDocImage = '';
                preview.classList.add('hidden');
            }
            document.getElementById('kyc-verify-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeKycModal() {
            document.getElementById('kyc-verify-modal').classList.add('hidden');
        }

        function handleKycDocUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (e) {
                tempKycDocImage = e.target.result;
                const preview = document.getElementById('kyc-doc-preview');
                preview.src = e.target.result;
                preview.classList.remove('hidden');
                const lbl = document.getElementById('kyc-doc-label');
                if (lbl) lbl.textContent = 'อัปโหลดรูปเอกสารเรียบร้อยแล้ว (คลิกเพื่อเปลี่ยน)';
            };
            reader.readAsDataURL(file);
        }

        async function submitShopperKyc(e) {
            e.preventDefault();
            const user = getActiveUser();
            if (!user) return;
            const fullname = document.getElementById('kyc-fullname').value.trim();
            const idNum = document.getElementById('kyc-id-number').value.trim();
            const bankName = document.getElementById('kyc-bank-name').value.trim();
            const bankAcc = document.getElementById('kyc-bank-account').value.trim();
            if (!fullname || !idNum || !bankName || !bankAcc) {
                showToast('กรุณากรอกข้อมูลและเลือกธนาคารสำหรับรับโอนเงินให้ครบถ้วน', 'error');
                return;
            }
            if (!tempKycDocImage) {
                showToast('กรุณาอัปโหลดรูปเอกสารยืนยันตัวตน (Selfie KYC) ก่อนกดส่ง', 'error');
                return;
            }

            user.kyc_fullname = fullname;
            user.kyc_id_number = idNum;
            user.kyc_bank_name = bankName;
            user.kyc_bank_account = `${bankName} ${bankAcc}`;
            user.kyc_doc_image = tempKycDocImage;
            user.kyc_verified = false;
            user.kyc_status = 'KYC_PENDING (รอแอดมินตรวจสอบ)';
            user.kyc_submitted_at = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
            if (user.rating === undefined) user.rating = 5.0;
            if (user.rating_count === undefined) user.rating_count = 0;

            closeKycModal();
            renderAll();
            await pushAllToSupabase(true);
            showToast('ส่งข้อมูลยืนยันตัวตน KYC เข้าสู่ระบบหลังบ้านแล้ว! กรุณารอแอดมินตรวจสอบและกดอนุมัติก่อนเริ่มโพสต์รับหิ้ว', 'info');
        }

        async function approveShopperKycByAdmin(userId) {
            const targetUser = appState.users.find(u => u.user_id === userId);
            if (!targetUser) return;
            targetUser.kyc_verified = true;
            targetUser.kyc_status = 'KYC_VERIFIED (แอดมินอนุมัติแล้ว)';
            renderAll();
            await pushAllToSupabase(true);
            showToast(`แอดมินอนุมัติยืนยันตัวตน KYC ของ "${targetUser.name}" (${userId}) เรียบร้อยแล้ว!`, 'success');
        }

        async function rejectShopperKycByAdmin(userId) {
            const targetUser = appState.users.find(u => u.user_id === userId);
            if (!targetUser) return;
            targetUser.kyc_verified = false;
            targetUser.kyc_status = 'KYC_REJECTED (ไม่ผ่าน • กรุณาส่งเอกสารใหม่)';
            renderAll();
            await pushAllToSupabase(true);
            showToast(`ปฏิเสธคำขอ KYC ของ "${targetUser.name}" (${userId}) แล้ว ผู้ใช้จะต้องอัปโหลดเอกสารใหม่`, 'info');
        }

        // -------------------------------------------------------------
        // 3. AUTHENTICATION (REGISTER & LOGIN)
        // -------------------------------------------------------------
        function switchAuthTab(tab) {
            const regPanel = document.getElementById('auth-panel-register');
            const logPanel = document.getElementById('auth-panel-login');
            const regTab = document.getElementById('auth-tab-register');
            const logTab = document.getElementById('auth-tab-login');
            if (!regPanel || !logPanel) return;

            if (tab === 'register') {
                regPanel.classList.remove('hidden');
                logPanel.classList.add('hidden');
                regTab.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-900 shadow-2xs transition';
                logTab.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 transition';
            } else {
                logPanel.classList.remove('hidden');
                regPanel.classList.add('hidden');
                logTab.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-900 shadow-2xs transition';
                regTab.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 transition';
            }
        }

        async function registerCustomerToSupabase(e) {
            e.preventDefault();
            const name = document.getElementById('reg-cust-name').value.trim();
            const phone = document.getElementById('reg-cust-phone').value.trim();
            const email = document.getElementById('reg-cust-email').value.trim().toLowerCase();
            const password = document.getElementById('reg-cust-password').value;
            const role = document.getElementById('reg-cust-role').value;
            const address = document.getElementById('reg-cust-address').value.trim();

            if (!name || !phone || !email || !password) return;

            const duplicate = appState.users.find(u => (u.email && u.email.toLowerCase() === email) || u.phone === phone);
            if (duplicate) {
                showToast('อีเมลหรือเบอร์โทรศัพท์นี้ถูกใช้สมัครสมาชิกแล้ว กรุณาเข้าสู่ระบบ', 'error');
                switchAuthTab('login');
                document.getElementById('login-identifier').value = email;
                return;
            }

            const nextNum = appState.users.length + 1;
            const newUserId = `USR-${String(nextNum).padStart(3, '0')}`;
            const isShopper = role === 'shopper';

            const newUser = {
                user_id: newUserId,
                name,
                phone,
                email,
                password,
                role,
                address,
                avatar: isShopper ? AVATARS.may : AVATARS.ploy,
                bio: phone ? `เบอร์โทร: ${phone}${address ? ' • ' + address : ''}` : 'สมาชิกใหม่ BuyMeThings',
                kyc_verified: false,
                kyc_status: isShopper ? 'KYC_REQUIRED (รอส่งยืนยันตัวตน)' : 'VERIFIED_BASIC (ลงทะเบียนใหม่)',
                rating: 5.0,
                rating_count: 0,
                main_balance: isShopper ? 0 : 2000,
                product_scan_wallet: 0,
                fee_pending_wallet: 0,
                fee_available_wallet: 0,
                followed_store_ids: []
            };

            appState.users.push(newUser);
            appState.loggedInUserId = newUserId;
            appState.currentRole = role;
            setWalletTab(isShopper ? 'shopper' : 'customer', false);

            e.target.reset();
            await pushAllToSupabase(true);

            if (isShopper) {
                navigateTo('profile');
                showToast(`สมัครผู้รับฝากหิ้วสำเร็จ (${newUserId}) กรุณาส่งเอกสาร KYC เพื่อรอแอดมินอนุมัติ`, 'info');
                openKycModal();
            } else {
                navigateTo('storefront');
                showToast(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับคุณ ${name}!`, 'success');
            }
        }

        function handleFormLogin(e) {
            e.preventDefault();
            const identifier = document.getElementById('login-identifier').value.trim().toLowerCase();
            const password = document.getElementById('login-password').value;
            const errEl = document.getElementById('login-error-msg');

            if (appState.users.length === 0) {
                errEl.textContent = 'ยังไม่มีบัญชีผู้ใช้ในระบบ กรุณาสมัครสมาชิกใหม่ก่อนเข้าสู่ระบบ';
                errEl.classList.remove('hidden');
                return;
            }

            const matched = appState.users.find(u =>
                (u.email && u.email.toLowerCase() === identifier) ||
                (u.phone && u.phone.toLowerCase() === identifier)
            );

            if (!matched) {
                errEl.textContent = 'ไม่พบบัญชีผู้ใช้นี้ในระบบ กรุณาตรวจสอบอีเมล/เบอร์โทร หรือสมัครสมาชิกใหม่';
                errEl.classList.remove('hidden');
                return;
            }

            if (matched.password && matched.password !== password) {
                errEl.textContent = 'รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง';
                errEl.classList.remove('hidden');
                return;
            }

            errEl.classList.add('hidden');
            appState.loggedInUserId = matched.user_id;
            appState.currentRole = matched.role;
            setWalletTab(matched.role === 'shopper' ? 'shopper' : 'customer', false);
            navigateTo('storefront');
            showToast(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ ${matched.name}`, 'success');
        }

        function openForgotPasswordModal() {
            const loginId = document.getElementById('login-identifier')?.value.trim() || '';
            const emailInput = document.getElementById('forgot-password-email');
            if (emailInput) emailInput.value = loginId.includes('@') ? loginId : '';
            document.getElementById('forgot-password-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeForgotPasswordModal() {
            document.getElementById('forgot-password-modal').classList.add('hidden');
        }

        function submitForgotPasswordEmail(e) {
            e.preventDefault();
            const email = document.getElementById('forgot-password-email').value.trim().toLowerCase();
            const exists = appState.users.find(u => u.email && u.email.toLowerCase() === email);
            if (!exists) {
                showToast('ไม่พบอีเมลนี้ในระบบ กรุณาตรวจสอบอีเมลหรือสมัครสมาชิกใหม่', 'error');
                return;
            }
            closeForgotPasswordModal();
            showToast(`ส่งลิงก์ตั้งรหัสผ่านใหม่ไปยังอีเมล ${email} เรียบร้อยแล้ว`, 'success');
        }

        // -------------------------------------------------------------
        // 4. STOREFRONT POSTS (ROLE PERMISSIONS, FILTERING & CRUD)
        // -------------------------------------------------------------
        const CATEGORY_LABELS = {
            limited: '🎁 ลิมิเต็ด & อีเวนต์',
            food: '🥐 อาหาร & คาเฟ่ดัง',
            fashion: '👜 แฟชั่น & เสื้อผ้า',
            beauty: '💄 เครื่องสำอาง & บิวตี้',
            gadget: '🎧 ของใช้ & แก๊ดเจ็ต'
        };

        const STATUS_BADGES = {
            OPEN: { text: 'กำลังเปิดรับ / กำลังตามหา', cls: 'bg-emerald-500 text-white' },
            CLOSING_SOON: { text: 'ใกล้ปิดรอบ / ด่วน', cls: 'bg-amber-400 text-slate-950' },
            SOLD_OUT: { text: 'ปิดรอบ / ได้ครบแล้ว', cls: 'bg-rose-600 text-white' }
        };

        function setStoreFilter(key, val) {
            appState.storeFilters[key] = val;
            if (key === 'search') {
                const clearBtn = document.getElementById('btn-clear-store-search');
                if (clearBtn) {
                    if (val && val.trim().length > 0) clearBtn.classList.remove('hidden');
                    else clearBtn.classList.add('hidden');
                }
            }
            if (key === 'category') {
                document.querySelectorAll('.cat-pill').forEach(btn => {
                    btn.className = btn.dataset.cat === val
                        ? 'cat-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-2xs transition whitespace-nowrap'
                        : 'cat-pill px-3.5 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition whitespace-nowrap';
                });
            }
            if (key === 'postType') {
                document.querySelectorAll('.ptype-pill').forEach(btn => {
                    btn.className = btn.dataset.ptype === val
                        ? 'ptype-pill px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white transition whitespace-nowrap'
                        : 'ptype-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition whitespace-nowrap';
                });
            }
            renderStores();
        }

        function triggerStoreSearch() {
            const input = document.getElementById('store-search-input');
            const q = input ? input.value : '';
            setStoreFilter('search', q);
            if (q.trim()) {
                showToast(`ค้นหาคำว่า "${q.trim()}" เรียบร้อยแล้ว`, 'info');
            }
        }

        function clearStoreSearch() {
            const input = document.getElementById('store-search-input');
            if (input) input.value = '';
            setStoreFilter('search', '');
        }

        function toggleFollowingOnly() {
            appState.storeFilters.followingOnly = !appState.storeFilters.followingOnly;
            const btn = document.getElementById('btn-following-only');
            if (btn) {
                btn.className = appState.storeFilters.followingOnly
                    ? 'px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-300 bg-rose-50 text-rose-700 flex items-center gap-1.5 transition'
                    : 'px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 bg-white hover:bg-rose-50 text-slate-700 flex items-center gap-1.5 transition';
            }
            renderStores();
        }

        function toggleFollowStore(storeId) {
            const user = getActiveUser();
            if (!user) {
                navigateTo('login');
                showToast('กรุณาเข้าสู่ระบบก่อนกดติดตามโพสต์', 'info');
                return;
            }
            if (!user.followed_store_ids) user.followed_store_ids = [];
            const store = appState.stores.find(s => s.id === storeId);
            const idx = user.followed_store_ids.indexOf(storeId);
            if (idx === -1) {
                user.followed_store_ids.push(storeId);
                if (store) store.followersCount = (store.followersCount || 0) + 1;
                showToast('เพิ่มเข้าในรายการติดตามแล้ว', 'success');
            } else {
                user.followed_store_ids.splice(idx, 1);
                if (store) store.followersCount = Math.max(0, (store.followersCount || 1) - 1);
                showToast('ยกเลิกการติดตามโพสต์แล้ว', 'info');
            }
            renderAll();
            pushAllToSupabase(true);
        }

        function renderStores() {
            const grid = document.getElementById('store-grid');
            if (!grid) return;

            const activeUser = getActiveUser();
            const followedIds = (activeUser && activeUser.followed_store_ids) ? activeUser.followed_store_ids : [];

            const cAll = document.getElementById('count-all-posts');
            const cOffer = document.getElementById('count-offer-posts');
            const cReq = document.getElementById('count-request-posts');
            const fBadge = document.getElementById('following-count-badge');
            if (cAll) cAll.textContent = appState.stores.length;
            if (cOffer) cOffer.textContent = appState.stores.filter(s => s.postType === 'SHOPPER_OFFER').length;
            if (cReq) cReq.textContent = appState.stores.filter(s => s.postType === 'CUSTOMER_REQUEST').length;
            if (fBadge) fBadge.textContent = followedIds.length;

            // Update CTA button text & style according to role (Customer = Request only, Shopper = KYC check + Offer)
            const ctaBtn = document.getElementById('btn-create-post-cta');
            const ctaLabel = document.getElementById('btn-create-post-label');
            if (ctaBtn && ctaLabel) {
                if (activeUser && activeUser.role === 'shopper') {
                    if (isShopperKycApproved(activeUser)) {
                        ctaBtn.className = 'px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition';
                        ctaLabel.textContent = 'ลงโพสต์เปิดรับฝากซื้อ + ใส่รูปสินค้า';
                    } else if (isShopperKycPending(activeUser)) {
                        ctaBtn.className = 'px-5 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition';
                        ctaLabel.textContent = '⏳ รอแอดมินตรวจสอบยืนยันตัวตน (KYC)';
                    } else {
                        ctaBtn.className = 'px-5 py-3 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition';
                        ctaLabel.textContent = '🔒 ยืนยันตัวตน (KYC) ก่อนลงโพสต์รับหิ้ว';
                    }
                } else {
                    ctaBtn.className = 'px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition';
                    ctaLabel.textContent = 'โพสต์ตามหาร้านรับฝากซื้อสินค้า';
                }
            }

            const searchQuery = (appState.storeFilters.search || '').trim().toLowerCase();
            const filtered = appState.stores.filter(s => {
                if (appState.storeFilters.postType !== 'all' && s.postType !== appState.storeFilters.postType) return false;
                if (appState.storeFilters.category !== 'all' && s.category !== appState.storeFilters.category) return false;
                if (appState.storeFilters.status !== 'all' && s.status !== appState.storeFilters.status) return false;
                if (appState.storeFilters.followingOnly && !followedIds.includes(s.id)) return false;
                if (searchQuery) {
                    const haystack = [
                        s.title,
                        s.location,
                        s.description,
                        s.authorName,
                        s.shopperName,
                        CATEGORY_LABELS[s.category] || s.category
                    ].filter(Boolean).join(' ').toLowerCase();
                    if (!haystack.includes(searchQuery)) return false;
                }
                return true;
            });

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
                        <div class="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                            <i data-lucide="store" class="w-7 h-7"></i>
                        </div>
                        <h3 class="font-bold text-slate-900 text-base">ยังไม่มีรายการโพสต์ในหน้านี้</h3>
                        <p class="text-xs text-slate-500 mt-1 mb-5">เริ่มต้นสร้างโพสต์ตามหาร้านรับฝากซื้อ หรือดึงข้อมูลจาก Supabase เพื่อแสดงรายการ</p>
                        <button onclick="openNewPostModal()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition">
                            <i data-lucide="plus-circle" class="w-4 h-4"></i> สร้างโพสต์แรกของคุณ
                        </button>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            const isViewerShopper = activeUser && activeUser.role === 'shopper';

            grid.innerHTML = filtered.map(s => {
                const st = STATUS_BADGES[s.status] || STATUS_BADGES.OPEN;
                const isOffer = s.postType === 'SHOPPER_OFFER';
                const isFollowed = followedIds.includes(s.id);
                const isOwner = activeUser && (activeUser.user_id === s.authorId || activeUser.role === 'admin');
                const authorUser = appState.users.find(u => u.user_id === s.authorId);
                const ratingScore = authorUser && authorUser.rating ? Number(authorUser.rating).toFixed(1) : '5.0';
                const ratingCount = authorUser && authorUser.rating_count ? authorUser.rating_count : 0;

                let actionButtonHtml = '';
                if (isOffer) {
                    actionButtonHtml = `
                        <button onclick="startChatFromStore('${s.id}')" class="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition">
                            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> ทักแชทฝากซื้อ
                        </button>
                    `;
                } else if (isViewerShopper) {
                    actionButtonHtml = `
                        <button onclick="startChatFromStore('${s.id}')" class="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition">
                            <i data-lucide="hand-helping" class="w-3.5 h-3.5"></i> ทักเสนอรับหิ้ว
                        </button>
                    `;
                } else {
                    actionButtonHtml = `
                        <span class="flex-1 py-2 px-3 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold text-center">
                            ประกาศตามหาร้านรับหิ้ว
                        </span>
                    `;
                }

                return `
                    <div class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <div class="relative h-44 bg-slate-100 overflow-hidden">
                                <img src="${s.image || PRODUCT_IMAGES.popmart}" alt="${s.title}" class="w-full h-full object-cover">
                                <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold shadow-xs ${isOffer ? 'bg-emerald-600 text-white' : 'bg-amber-400 text-slate-950'}">
                                        ${isOffer ? '🛍️ เปิดรับหิ้ว' : '🙋 ตามหาร้านรับฝาก'}
                                    </span>
                                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold shadow-xs ${st.cls}">
                                        ${st.text}
                                    </span>
                                </div>
                                <button onclick="toggleFollowStore('${s.id}')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-rose-500 flex items-center justify-center shadow-xs transition" title="ติดตามโพสต์">
                                    <i data-lucide="heart" class="w-4 h-4 ${isFollowed ? 'fill-current' : ''}"></i>
                                </button>
                            </div>

                            <div class="p-4 space-y-2.5">
                                <div class="flex items-center justify-between text-[11px] text-slate-500">
                                    <span class="font-semibold text-indigo-600">${CATEGORY_LABELS[s.category] || s.category}</span>
                                    <span class="flex items-center gap-1"><i data-lucide="heart" class="w-3 h-3 text-rose-500"></i> ${s.followersCount || 0}</span>
                                </div>

                                <h3 class="font-bold text-slate-900 text-sm line-clamp-2">${s.title}</h3>
                                <p class="text-xs text-slate-500 line-clamp-2">${s.description || '-'}</p>

                                <div class="flex items-center gap-1.5 text-[11px] text-slate-600">
                                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
                                    <span class="truncate">${s.location}</span>
                                </div>

                                <div class="grid grid-cols-2 gap-2 pt-1">
                                    <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
                                        <span class="text-[10px] text-slate-500 block">ราคาสินค้าประมาณ</span>
                                        <span class="text-xs font-bold text-slate-900">${formatCurrency(s.itemPrice)}</span>
                                    </div>
                                    <div class="p-2 rounded-xl bg-emerald-50/70 border border-emerald-100">
                                        <span class="text-[10px] text-emerald-800 block">${isOffer ? 'ค่าฝากหิ้ว' : 'งบค่าฝากที่เสนอ'}</span>
                                        <span class="text-xs font-bold text-emerald-700">${formatCurrency(s.baseFee)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="px-4 pb-4 pt-2 border-t border-slate-100 space-y-2.5">
                            <div class="flex items-center justify-between text-xs">
                                <div class="flex items-center gap-2 min-w-0">
                                    <img src="${s.shopperAvatar || AVATARS.ploy}" class="w-6 h-6 rounded-full object-cover border border-slate-200">
                                    <span class="font-semibold text-slate-800 truncate">${s.authorName || s.shopperName}</span>
                                </div>
                                ${isOffer ? `<span class="text-[11px] font-bold text-amber-600 flex items-center gap-0.5 shrink-0"><i data-lucide="star" class="w-3 h-3 fill-current"></i> ${ratingScore} (${ratingCount})</span>` : ''}
                            </div>

                            <div class="flex items-center gap-2">
                                ${actionButtonHtml}
                                ${isOwner ? `
                                    <button onclick="openEditPostModal('${s.id}')" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="แก้ไขโพสต์">
                                        <i data-lucide="edit-3" class="w-4 h-4"></i>
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            lucide.createIcons();
        }

        function openNewPostModal() {
            const user = getActiveUser();
            if (!user) {
                navigateTo('login');
                showToast('กรุณาสมัครสมาชิกหรือเข้าสู่ระบบก่อนสร้างโพสต์', 'info');
                return;
            }
            const isShopper = user.role === 'shopper';
            if (isShopper && !isShopperKycApproved(user)) {
                if (isShopperKycPending(user)) {
                    showToast('เอกสาร KYC ของคุณอยู่ระหว่างรอแอดมินตรวจสอบและกดอนุมัติ ยังไม่สามารถโพสต์รับหิ้วได้ในขณะนี้', 'info');
                } else {
                    showToast('ผู้รับฝากหิ้วต้องส่งข้อมูลยืนยันตัวตน (KYC) และรอแอดมินอนุมัติก่อนจึงจะโพสต์รับฝากซื้อได้', 'error');
                    openKycModal();
                }
                return;
            }
            const iconBox = document.getElementById('new-post-modal-icon');
            const titleEl = document.getElementById('new-post-modal-title');
            const subEl = document.getElementById('new-post-modal-subtitle');
            const noticeText = document.getElementById('new-post-role-notice-text');
            const titleLabel = document.getElementById('new-post-title-label');
            const feeLabel = document.getElementById('new-post-fee-label');
            const submitBtn = document.getElementById('new-post-submit-btn');

            if (isShopper) {
                iconBox.className = 'w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center';
                titleEl.textContent = 'ลงโพสต์เปิดรับฝากซื้อสินค้า';
                subEl.textContent = 'ระบุร้านค้า สินค้าที่รับหิ้ว และอัตราค่าฝากซื้อ';
                noticeText.textContent = 'คุณกำลังโพสต์ในฐานะผู้รับฝากหิ้วที่ยืนยันตัวตน KYC แล้ว';
                titleLabel.textContent = 'ชื่อร้าน / สินค้าที่เปิดรับฝากซื้อ *';
                feeLabel.textContent = 'ค่าฝากหิ้วเริ่มต้น (บาท) *';
                submitBtn.className = 'flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5';
            } else {
                iconBox.className = 'w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center';
                titleEl.textContent = 'โพสต์ตามหาร้านรับฝากซื้อสินค้า';
                subEl.textContent = 'ระบุสินค้าที่อยากให้หิ้วและงบค่าฝาก เพื่อให้ผู้รับฝากทักแชทเสนอรับงาน';
                noticeText.textContent = 'บัญชีผู้ฝากซื้อ (Customer) สามารถโพสต์ตามหาร้านรับฝากซื้อได้เท่านั้น (ไม่สามารถโพสต์เปิดรับหิ้วสินค้าเองได้)';
                titleLabel.textContent = 'ชื่อสินค้า / ร้านที่ต้องการตามหาคนรับฝาก *';
                feeLabel.textContent = 'งบค่าฝากหิ้วที่เสนอ (บาท) *';
                submitBtn.className = 'flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-xs flex items-center justify-center gap-1.5';
            }

            document.getElementById('new-post-image-preview').src = appState.tempNewPostImage || PRODUCT_IMAGES.popmart;
            document.getElementById('new-post-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeNewPostModal() {
            document.getElementById('new-post-modal').classList.add('hidden');
        }

        function handleNewPostImageUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (e) {
                appState.tempNewPostImage = e.target.result;
                document.getElementById('new-post-image-preview').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        async function submitNewStorePost(e) {
            e.preventDefault();
            const user = getActiveUser();
            if (!user) return;
            const isShopper = user.role === 'shopper';
            if (isShopper && !isShopperKycApproved(user)) {
                showToast('ผู้รับฝากหิ้วต้องผ่านการอนุมัติ KYC จากแอดมินก่อนจึงจะโพสต์ได้', 'error');
                return;
            }

            const newId = 'store-' + (appState.stores.length + 1);
            const post = {
                id: newId,
                postType: isShopper ? 'SHOPPER_OFFER' : 'CUSTOMER_REQUEST',
                title: document.getElementById('new-post-title').value.trim(),
                category: document.getElementById('new-post-category').value,
                status: document.getElementById('new-post-status').value,
                itemPrice: parseFloat(document.getElementById('new-post-price').value) || 0,
                baseFee: parseFloat(document.getElementById('new-post-fee').value) || 0,
                followersCount: 0,
                image: appState.tempNewPostImage || PRODUCT_IMAGES.popmart,
                authorId: user.user_id,
                authorName: user.name,
                authorRole: user.role,
                shopperId: isShopper ? user.user_id : '',
                shopperName: isShopper ? user.name : 'รอผู้รับฝากเสนอรับงาน',
                shopperAvatar: user.avatar,
                location: document.getElementById('new-post-location').value.trim(),
                description: document.getElementById('new-post-desc').value.trim()
            };

            appState.stores.unshift(post);
            closeNewPostModal();
            e.target.reset();
            renderAll();
            await pushAllToSupabase(true);
            showToast('เผยแพร่โพสต์และบันทึกข้อมูลเข้าหลังบ้านเรียบร้อยแล้ว!', 'success');
        }

        function openEditPostModal(postId) {
            const post = appState.stores.find(s => s.id === postId);
            if (!post) return;
            document.getElementById('edit-post-id').value = post.id;
            document.getElementById('edit-post-title').value = post.title;
            document.getElementById('edit-post-category').value = post.category;
            document.getElementById('edit-post-status').value = post.status;
            document.getElementById('edit-post-price').value = post.itemPrice;
            document.getElementById('edit-post-fee').value = post.baseFee;
            document.getElementById('edit-post-location').value = post.location;
            document.getElementById('edit-post-desc').value = post.description || '';
            document.getElementById('edit-post-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeEditPostModal() {
            document.getElementById('edit-post-modal').classList.add('hidden');
        }

        async function submitEditStorePost(e) {
            e.preventDefault();
            const postId = document.getElementById('edit-post-id').value;
            const post = appState.stores.find(s => s.id === postId);
            if (!post) return;

            post.title = document.getElementById('edit-post-title').value.trim();
            post.category = document.getElementById('edit-post-category').value;
            post.status = document.getElementById('edit-post-status').value;
            post.itemPrice = parseFloat(document.getElementById('edit-post-price').value) || 0;
            post.baseFee = parseFloat(document.getElementById('edit-post-fee').value) || 0;
            post.location = document.getElementById('edit-post-location').value.trim();
            post.description = document.getElementById('edit-post-desc').value.trim();

            closeEditPostModal();
            renderAll();
            await pushAllToSupabase(true);
            showToast('อัปเดตโพสต์เข้าหลังบ้านและ Supabase เรียบร้อยแล้ว', 'success');
        }

        async function deleteStorePostFromModal() {
            const postId = document.getElementById('edit-post-id').value;
            const idx = appState.stores.findIndex(s => s.id === postId);
            if (idx === -1) return;
            appState.stores.splice(idx, 1);
            closeEditPostModal();
            renderAll();
            await sbDeleteRow('safehiew_posts', 'id', postId);
            await pushAllToSupabase(true);
            showToast('ลบโพสต์ออกจากระบบเรียบร้อยแล้ว', 'info');
        }

        function startChatFromStore(storeId) {
            const store = appState.stores.find(s => s.id === storeId);
            if (!store) return;
            appState.selectedStoreId = storeId;
            document.getElementById('chat-partner-name').textContent = `${store.authorName || store.shopperName} • ${store.title}`;
            document.getElementById('chat-partner-avatar').src = store.shopperAvatar || AVATARS.may;
            document.getElementById('bill-store').value = store.title;
            document.getElementById('bill-items').value = store.title;
            document.getElementById('bill-product-price').value = store.itemPrice || 500;
            document.getElementById('bill-fee-price').value = store.baseFee || 80;
            updateBillPreview();
            navigateTo('chat');
        }

        // -------------------------------------------------------------
        // 5. CHAT, ESCROW BILLS & CHECKOUT PAYMENT
        // -------------------------------------------------------------
        function updateBillPreview() {
            const p = parseFloat(document.getElementById('bill-product-price')?.value) || 0;
            const f = parseFloat(document.getElementById('bill-fee-price')?.value) || 0;
            const el = document.getElementById('bill-total-preview');
            if (el) el.textContent = formatCurrency(p + f);
        }

        function sendChatMessage(e) {
            e.preventDefault();
            const input = document.getElementById('chat-input');
            const text = input.value.trim();
            if (!text) return;

            const user = getActiveUser();
            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

            appState.chatMessages.push({
                id: 'msg-' + Date.now(),
                sender: user ? user.role : 'customer',
                senderId: user ? user.user_id : undefined,
                senderName: user ? user.name : 'ผู้ใช้งาน',
                text,
                time: timeStr
            });

            input.value = '';
            renderChat();
            pushAllToSupabase(true);
        }

        async function createOrderBill(e) {
            e.preventDefault();
            const user = getActiveUser();
            if (!user) {
                navigateTo('login');
                showToast('กรุณาสมัครสมาชิกหรือเข้าสู่ระบบก่อนสร้างบิลฝากซื้อ', 'info');
                return;
            }

            const storeName = document.getElementById('bill-store').value.trim();
            const items = document.getElementById('bill-items').value.trim();
            const productAmount = parseFloat(document.getElementById('bill-product-price').value) || 0;
            const feeAmount = parseFloat(document.getElementById('bill-fee-price').value) || 0;
            const totalAmount = productAmount + feeAmount;

            const selectedStore = appState.stores.find(s => s.id === appState.selectedStoreId);
            const customerUser = user.role === 'customer' ? user : (appState.users.find(u => u.role === 'customer') || user);
            const shopperUser = user.role === 'shopper'
                ? user
                : (selectedStore && selectedStore.shopperId ? appState.users.find(u => u.user_id === selectedStore.shopperId) : appState.users.find(u => u.role === 'shopper'));

            const orderId = 'ORD-' + new Date().getFullYear() + '-' + String(appState.orders.length + 1).padStart(3, '0');
            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

            const newOrder = {
                order_id: orderId,
                post_id: selectedStore ? selectedStore.id : null,
                customer_id: customerUser.user_id,
                shopper_id: shopperUser ? shopperUser.user_id : 'SHOPPER-OPEN',
                shopper_name: shopperUser ? shopperUser.name : (selectedStore ? selectedStore.shopperName : 'ผู้รับฝากหิ้ว'),
                store_name: storeName,
                items,
                product_amount: productAmount,
                fee_amount: feeAmount,
                total_amount: totalAmount,
                status: 'PENDING_PAYMENT',
                created_at: timeStr
            };

            appState.orders.unshift(newOrder);
            appState.pendingCheckoutOrderId = orderId;

            appState.chatMessages.push({
                id: 'msg-bill-' + Date.now(),
                sender: 'bill',
                senderId: user.user_id,
                senderName: 'ระบบออกบิล BuyMeThings Escrow',
                orderId,
                storeName,
                items,
                productAmount,
                feeAmount,
                totalAmount,
                time: timeStr
            });

            renderAll();
            await pushAllToSupabase(true);
            showToast(`สร้างบิล ${orderId} เรียบร้อยแล้ว! คลิกชำระเงินในแชทได้เลย`, 'success');
        }

        function renderChat() {
            const box = document.getElementById('chat-messages');
            if (!box) return;

            box.innerHTML = appState.chatMessages.map(m => {
                if (m.sender === 'bill') {
                    const order = appState.orders.find(o => o.order_id === m.orderId);
                    const isPaid = order && order.status !== 'PENDING_PAYMENT';
                    return `
                        <div class="bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow-xs max-w-md mx-auto">
                            <div class="flex items-center justify-between border-b border-slate-100 pb-2 mb-2.5">
                                <span class="text-xs font-bold text-indigo-700 flex items-center gap-1.5">
                                    <i data-lucide="receipt" class="w-4 h-4"></i> ใบตกลงฝากซื้อ ${m.orderId}
                                </span>
                                <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                                    ${isPaid ? 'ชำระเงินเข้าระบบกลางแล้ว' : 'รอชำระเงิน'}
                                </span>
                            </div>
                            <p class="text-xs font-bold text-slate-900">${m.storeName}</p>
                            <p class="text-xs text-slate-600 mb-3">${m.items}</p>
                            <div class="grid grid-cols-2 gap-2 text-xs mb-3">
                                <div class="p-2 rounded-xl bg-indigo-50 text-indigo-900">
                                    <span class="block text-[10px] text-indigo-600">ค่าสินค้า (Scan-Only)</span>
                                    <strong>${formatCurrency(m.productAmount)}</strong>
                                </div>
                                <div class="p-2 rounded-xl bg-emerald-50 text-emerald-900">
                                    <span class="block text-[10px] text-emerald-600">ค่าฝากหิ้ว (Escrow)</span>
                                    <strong>${formatCurrency(m.feeAmount)}</strong>
                                </div>
                            </div>
                            <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                                <span class="text-xs font-bold text-slate-900">รวมสุทธิ: <span class="text-indigo-700 text-sm">${formatCurrency(m.totalAmount)}</span></span>
                                ${!isPaid ? `
                                    <button onclick="openCheckoutForOrder('${m.orderId}')" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                                        ชำระเงินเข้าระบบกลาง →
                                    </button>
                                ` : `
                                    <button onclick="navigateTo('wallet')" class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                                        ดูสถานะในกระเป๋าเงิน
                                    </button>
                                `}
                            </div>
                        </div>
                    `;
                }

                const isRight = m.sender === 'customer';
                return `
                    <div class="flex flex-col ${isRight ? 'items-end' : 'items-start'}">
                        <span class="text-[10px] text-slate-400 mb-1 px-1">${m.senderName} • ${m.time}</span>
                        <div class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm max-w-[80%] shadow-2xs ${isRight ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'}">
                            ${m.text}
                        </div>
                    </div>
                `;
            }).join('');

            box.scrollTop = box.scrollHeight;
            lucide.createIcons();
        }

        function openCheckoutForOrder(orderId) {
            appState.pendingCheckoutOrderId = orderId;
            navigateTo('payment');
        }

        function renderPaymentPage() {
            const container = document.getElementById('payment-content');
            if (!container) return;

            const order = appState.orders.find(o => o.order_id === appState.pendingCheckoutOrderId) || appState.orders.find(o => o.status === 'PENDING_PAYMENT');
            if (!order) {
                container.innerHTML = `
                    <div class="text-center py-10">
                        <p class="text-sm font-bold text-slate-800">ไม่มีรายการบิลที่รอชำระเงินในขณะนี้</p>
                        <button onclick="navigateTo('chat')" class="mt-4 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">กลับไปหน้าแชทเพื่อสร้างบิล</button>
                    </div>
                `;
                return;
            }

            const activeUser = getActiveUser();
            const customer = (activeUser && activeUser.role === 'customer' ? activeUser : appState.users.find(u => u.user_id === order.customer_id)) || { main_balance: 0 };

            container.innerHTML = `
                <div class="space-y-5">
                    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span class="text-[11px] font-mono text-indigo-600 font-bold">${order.order_id}</span>
                            <h3 class="font-bold text-slate-900 text-base">${order.store_name}</h3>
                            <p class="text-xs text-slate-600">${order.items}</p>
                        </div>
                        <div class="text-right">
                            <span class="text-xs text-slate-500 block">ยอดโอนรวมทั้งหมด</span>
                            <span class="text-2xl font-bold text-indigo-700">${formatCurrency(order.total_amount)}</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
                            <span class="text-xs font-bold text-indigo-900 block">1. กระเป๋าค่าสินค้า (Scan-Only)</span>
                            <span class="text-xl font-bold text-indigo-700 mt-1 block">${formatCurrency(order.product_amount)}</span>
                            <span class="text-[11px] text-indigo-700/80 mt-1 block">ผู้รับฝากสแกนจ่ายหน้าร้านได้เท่านั้น</span>
                        </div>
                        <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                            <span class="text-xs font-bold text-emerald-900 block">2. กระเป๋าค่าฝากหิ้ว (Escrow Hold)</span>
                            <span class="text-xl font-bold text-emerald-700 mt-1 block">${formatCurrency(order.fee_amount)}</span>
                            <span class="text-[11px] text-emerald-700/80 mt-1 block">ปลดล็อกเมื่อคุณกดยืนยันรับสินค้า</span>
                        </div>
                    </div>

                    <div class="p-4 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                        <span class="text-slate-600">ยอดเงินคงเหลือในกระเป๋าหลักของคุณ:</span>
                        <strong class="text-sm text-slate-900">${formatCurrency(customer.main_balance || 0)}</strong>
                    </div>

                    <button onclick="confirmEscrowPayment('${order.order_id}')" class="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition">
                        <i data-lucide="shield-check" class="w-5 h-5"></i> ยืนยันโอนเงินเข้าระบบแยกกระเป๋า (${formatCurrency(order.total_amount)})
                    </button>
                </div>
            `;
            lucide.createIcons();
        }

        async function confirmEscrowPayment(orderId) {
            const order = appState.orders.find(o => o.order_id === orderId);
            if (!order) return;

            const activeUser = getActiveUser();
            const customer = (activeUser && activeUser.role === 'customer' ? activeUser : appState.users.find(u => u.user_id === order.customer_id));
            if (!customer) {
                showToast('ไม่พบบัญชีผู้ฝากซื้อ', 'error');
                return;
            }

            if ((customer.main_balance || 0) < order.total_amount) {
                showToast('ยอดเงินในกระเป๋าหลักไม่เพียงพอ กรุณาเติมเงินก่อนชำระเงิน', 'error');
                navigateTo('wallet');
                openTopUpModal();
                return;
            }

            customer.main_balance -= order.total_amount;
            order.status = 'ESCROW_FUNDED';

            const shopper = appState.users.find(u => u.user_id === order.shopper_id) || appState.users.find(u => u.role === 'shopper');
            if (shopper) {
                order.shopper_id = shopper.user_id;
                shopper.product_scan_wallet = (shopper.product_scan_wallet || 0) + order.product_amount;
                shopper.fee_pending_wallet = (shopper.fee_pending_wallet || 0) + order.fee_amount;
            }

            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

            appState.walletTransactions.unshift({
                tx_id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                order_id: order.order_id,
                type: 'ESCROW_SPLIT_DEPOSIT',
                bucket: 'PRODUCT_SCAN + FEE_PENDING',
                from_user: `${customer.user_id} (${customer.name})`,
                to_user: 'BUYMETHINGS_ESCROW_VAULT',
                amount: order.total_amount,
                note: `แยกค่าสินค้า ฿${order.product_amount} + ค่าฝากหิ้ว ฿${order.fee_amount}`,
                timestamp: timeStr
            });

            renderAll();
            await pushAllToSupabase(true);
            navigateTo('wallet');
            showToast(`ชำระเงิน ${formatCurrency(order.total_amount)} สำเร็จ! ระบบแยกเข้า 2 กระเป๋าเรียบร้อยแล้ว`, 'success');
        }

        // -------------------------------------------------------------
        // 6. DUAL-WALLET, QR SCANNER, DELIVERY CONFIRM & STAR RATING
        // -------------------------------------------------------------
        let currentWalletTab = 'customer';

        function setWalletTab(tab, shouldRender = true) {
            currentWalletTab = tab;
            const cBtn = document.getElementById('wtab-customer');
            const sBtn = document.getElementById('wtab-shopper');
            const cView = document.getElementById('wallet-view-customer');
            const sView = document.getElementById('wallet-view-shopper');
            if (!cBtn || !sBtn || !cView || !sView) return;

            if (tab === 'customer') {
                cBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white shadow-2xs transition flex items-center gap-1.5';
                sBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5';
                cView.classList.remove('hidden');
                sView.classList.add('hidden');
            } else {
                sBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white shadow-2xs transition flex items-center gap-1.5';
                cBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5';
                sView.classList.remove('hidden');
                cView.classList.add('hidden');
            }
            if (shouldRender) renderWalletPage();
        }

        function renderWalletPage() {
            const activeUser = getActiveUser();
            const customer = (activeUser && activeUser.role === 'customer' ? activeUser : appState.users.find(u => u.role === 'customer')) || { main_balance: 0 };
            const shopper = (activeUser && activeUser.role === 'shopper' ? activeUser : appState.users.find(u => u.role === 'shopper')) || { product_scan_wallet: 0, fee_pending_wallet: 0, fee_available_wallet: 0 };

            const activeOrders = appState.orders.filter(o => o.status === 'ESCROW_FUNDED' || o.status === 'MERCHANT_PAID');
            const heldProduct = activeOrders.reduce((sum, o) => sum + (o.product_amount || 0), 0);
            const heldFee = activeOrders.reduce((sum, o) => sum + (o.fee_amount || 0), 0);

            const elMain = document.getElementById('cust-main-balance');
            const elEscP = document.getElementById('cust-escrow-product');
            const elEscF = document.getElementById('cust-escrow-fee');
            const elShopP = document.getElementById('shopper-product-balance');
            const elShopFP = document.getElementById('shopper-fee-pending');
            const elShopFA = document.getElementById('shopper-fee-available');

            if (elMain) elMain.textContent = formatCurrency(customer.main_balance || 0);
            if (elEscP) elEscP.textContent = formatCurrency(heldProduct);
            if (elEscF) elEscF.textContent = formatCurrency(heldFee);
            if (elShopP) elShopP.textContent = formatCurrency(shopper.product_scan_wallet || 0);
            if (elShopFP) elShopFP.textContent = formatCurrency(shopper.fee_pending_wallet || 0);
            if (elShopFA) elShopFA.textContent = formatCurrency(shopper.fee_available_wallet || 0);

            const custList = document.getElementById('customer-orders-list');
            if (custList) {
                if (appState.orders.length === 0) {
                    custList.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">ยังไม่มีรายการคำสั่งซื้อในระบบ</p>`;
                } else {
                    custList.innerHTML = appState.orders.map(o => `
                        <div class="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="font-mono text-xs font-bold text-indigo-700">${o.order_id}</span>
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${o.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${o.status}</span>
                                </div>
                                <p class="font-bold text-sm text-slate-900 mt-0.5">${o.store_name}</p>
                                <p class="text-xs text-slate-500">${o.items} • ค่าสินค้า ${formatCurrency(o.product_amount)} + ค่าหิ้ว ${formatCurrency(o.fee_amount)}</p>
                            </div>
                            <div class="flex items-center gap-2">
                                ${o.status === 'PENDING_PAYMENT' ? `
                                    <button onclick="openCheckoutForOrder('${o.order_id}')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">ชำระเงิน</button>
                                ` : o.status !== 'COMPLETED' ? `
                                    <button onclick="confirmOrderDelivered('${o.order_id}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-2xs transition">
                                        ✓ ยืนยันได้รับสินค้าแล้ว
                                    </button>
                                ` : o.rated ? `
                                    <span class="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold">⭐ ให้คะแนนแล้ว (${o.rating_given || 5} ดาว)</span>
                                ` : `
                                    <button onclick="openRateModal('${o.order_id}')" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition">
                                        ⭐ ให้คะแนนดาวร้านรับหิ้ว
                                    </button>
                                `}
                            </div>
                        </div>
                    `).join('');
                }
            }

            const shopList = document.getElementById('shopper-orders-list');
            if (shopList) {
                if (appState.orders.length === 0) {
                    shopList.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">ยังไม่มีงานรับฝากซื้อในขณะนี้</p>`;
                } else {
                    shopList.innerHTML = appState.orders.map(o => `
                        <div class="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <span class="font-mono text-xs font-bold text-indigo-700">${o.order_id}</span>
                                <p class="font-bold text-sm text-slate-900">${o.store_name}</p>
                                <p class="text-xs text-slate-500">${o.items} • สถานะ: <strong>${o.status}</strong></p>
                            </div>
                            <div class="text-right text-xs">
                                <span class="block text-indigo-700 font-bold">ค่าสินค้า: ${formatCurrency(o.product_amount)}</span>
                                <span class="block text-emerald-700 font-bold">ค่าฝากหิ้ว: ${formatCurrency(o.fee_amount)}</span>
                            </div>
                        </div>
                    `).join('');
                }
            }
        }

        async function confirmOrderDelivered(orderId) {
            const order = appState.orders.find(o => o.order_id === orderId);
            if (!order || order.status === 'COMPLETED') return;

            order.status = 'COMPLETED';
            const shopper = appState.users.find(u => u.user_id === order.shopper_id) || appState.users.find(u => u.role === 'shopper');
            if (shopper) {
                shopper.fee_pending_wallet = Math.max(0, (shopper.fee_pending_wallet || 0) - order.fee_amount);
                shopper.fee_available_wallet = (shopper.fee_available_wallet || 0) + order.fee_amount;
            }

            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            appState.walletTransactions.unshift({
                tx_id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                order_id: order.order_id,
                type: 'ESCROW_FEE_RELEASED',
                bucket: 'SHOPPER_FEE_AVAILABLE',
                from_user: 'BUYMETHINGS_ESCROW_VAULT',
                to_user: shopper ? `${shopper.user_id} (${shopper.name})` : 'SHOPPER',
                amount: order.fee_amount,
                note: 'ลูกค้ายืนยันได้รับสินค้า ปลดล็อกค่าฝากหิ้วเข้ากระเป๋าพร้อมถอน',
                timestamp: timeStr
            });

            renderAll();
            await pushAllToSupabase(true);
            showToast('ยืนยันได้รับสินค้าแล้ว! ปลดล็อกค่าฝากหิ้วให้ผู้รับฝากเรียบร้อย', 'success');
            openRateModal(orderId);
        }

        let selectedRatingStars = 5;

        function openRateModal(orderId) {
            const order = appState.orders.find(o => o.order_id === orderId);
            if (!order) return;
            document.getElementById('rate-order-id').value = orderId;
            document.getElementById('rate-modal-order-info').textContent = `คำสั่งซื้อ: ${orderId} • ${order.store_name}`;
            selectStarRating(5);
            document.getElementById('rate-shopper-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeRateModal() {
            document.getElementById('rate-shopper-modal').classList.add('hidden');
        }

        function selectStarRating(stars) {
            selectedRatingStars = stars;
            const labels = {
                1: '1.0 ดาว — ควรปรับปรุง',
                2: '2.0 ดาว — พอใช้',
                3: '3.0 ดาว — ปานกลาง',
                4: '4.0 ดาว — ดีมาก บริการประทับใจ',
                5: '5.0 ดาว — ยอดเยี่ยมมาก ประทับใจสุดๆ'
            };
            document.getElementById('star-rating-label').textContent = labels[stars] || '';
            document.querySelectorAll('.star-pick-btn').forEach(btn => {
                const s = parseInt(btn.dataset.star, 10);
                btn.className = s <= stars
                    ? 'star-pick-btn p-1 text-amber-400 transition transform hover:scale-110'
                    : 'star-pick-btn p-1 text-slate-300 transition transform hover:scale-110';
            });
        }

        async function submitShopperRating(e) {
            e.preventDefault();
            const orderId = document.getElementById('rate-order-id').value;
            const order = appState.orders.find(o => o.order_id === orderId);
            if (!order) return;

            order.rated = true;
            order.rating_given = selectedRatingStars;
            order.rating_comment = document.getElementById('rate-comment').value.trim();

            const shopper = appState.users.find(u => u.user_id === order.shopper_id) || appState.users.find(u => u.role === 'shopper');
            if (shopper) {
                const oldCount = shopper.rating_count || 0;
                const oldAvg = shopper.rating || 5.0;
                const newCount = oldCount + 1;
                shopper.rating = Number((((oldAvg * oldCount) + selectedRatingStars) / newCount).toFixed(2));
                shopper.rating_count = newCount;
            }

            closeRateModal();
            renderAll();
            await pushAllToSupabase(true);
            showToast(`ขอบคุณสำหรับการให้คะแนน ${selectedRatingStars} ดาว!`, 'success');
        }

        function openMerchantScanModal() {
            const activeUser = getActiveUser();
            const shopper = (activeUser && activeUser.role === 'shopper' ? activeUser : appState.users.find(u => u.role === 'shopper')) || { product_scan_wallet: 0 };
            document.getElementById('modal-scan-available').textContent = formatCurrency(shopper.product_scan_wallet || 0);
            document.getElementById('scan-amount').value = shopper.product_scan_wallet || 0;
            document.getElementById('merchant-scan-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function closeMerchantScanModal() {
            document.getElementById('merchant-scan-modal').classList.add('hidden');
        }

        let pendingScanPayload = null;
        let qrCameraStream = null;

        function executeMerchantScan(e) {
            e.preventDefault();
            const activeUser = getActiveUser();
            const shopper = (activeUser && activeUser.role === 'shopper' ? activeUser : appState.users.find(u => u.role === 'shopper'));
            const merchantName = document.getElementById('scan-merchant-name').value.trim();
            const amount = parseFloat(document.getElementById('scan-amount').value) || 0;

            if (!shopper || amount <= 0 || amount > (shopper.product_scan_wallet || 0)) {
                showToast('วงเงินค่าสินค้าสำหรับสแกนจ่ายไม่เพียงพอ', 'error');
                return;
            }

            pendingScanPayload = { merchantName, amount, shopperId: shopper.user_id };
            closeMerchantScanModal();

            document.getElementById('mock-qr-merchant-label').textContent = merchantName;
            document.getElementById('scanner-target-merchant').textContent = merchantName;
            document.getElementById('scanner-target-amount').textContent = formatCurrency(amount);
            document.getElementById('qr-scanner-viewfinder-step').classList.remove('hidden');
            document.getElementById('qr-scanner-receipt-step').classList.add('hidden');
            document.getElementById('qr-scanner-screen').classList.remove('hidden');
            lucide.createIcons();
        }

        async function switchScannerCameraMode(mode) {
            const video = document.getElementById('qr-live-video');
            const mockBox = document.getElementById('qr-mock-backdrop');
            if (mode === 'live' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                try {
                    qrCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                    video.srcObject = qrCameraStream;
                    video.classList.remove('hidden');
                    mockBox.classList.add('hidden');
                } catch (err) {
                    showToast('ไม่สามารถเปิดกล้องจริงได้ ใช้โหมดจำลองหน้าร้านแทน', 'info');
                }
            } else {
                if (qrCameraStream) {
                    qrCameraStream.getTracks().forEach(t => t.stop());
                    qrCameraStream = null;
                }
                video.classList.add('hidden');
                mockBox.classList.remove('hidden');
            }
        }

        function closeQrScannerScreen() {
            if (qrCameraStream) {
                qrCameraStream.getTracks().forEach(t => t.stop());
                qrCameraStream = null;
            }
            document.getElementById('qr-scanner-screen').classList.add('hidden');
        }

        async function completeMerchantQrScan() {
            if (!pendingScanPayload) return;
            const { merchantName, amount, shopperId } = pendingScanPayload;
            const shopper = appState.users.find(u => u.user_id === shopperId) || appState.users.find(u => u.role === 'shopper');
            if (!shopper) return;

            shopper.product_scan_wallet = Math.max(0, (shopper.product_scan_wallet || 0) - amount);
            const activeOrder = appState.orders.find(o => o.status === 'ESCROW_FUNDED');
            if (activeOrder) activeOrder.status = 'MERCHANT_PAID';

            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            const scanId = 'SCN-' + Math.floor(1000 + Math.random() * 9000);
            const orderId = activeOrder ? activeOrder.order_id : 'DIRECT-SCAN';

            appState.merchantScanLogs.unshift({
                scan_id: scanId,
                order_id: orderId,
                shopper_id: shopper.user_id,
                merchant_qr_name: merchantName,
                amount_paid: amount,
                payment_rail: 'THAI_QR_SCAN_ONLY',
                timestamp: timeStr
            });

            appState.walletTransactions.unshift({
                tx_id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                order_id: orderId,
                type: 'MERCHANT_QR_SCAN_PAY',
                bucket: 'PRODUCT_SCAN_WALLET',
                from_user: `${shopper.user_id} (Scan-Only)`,
                to_user: merchantName,
                amount: -amount,
                note: `สแกนจ่ายร้านค้า ${merchantName}`,
                timestamp: timeStr
            });

            document.getElementById('receipt-scan-id').textContent = scanId;
            document.getElementById('receipt-order-id').textContent = orderId;
            document.getElementById('receipt-merchant-name').textContent = merchantName;
            document.getElementById('receipt-timestamp').textContent = timeStr;
            document.getElementById('receipt-amount').textContent = formatCurrency(amount);

            document.getElementById('qr-scanner-viewfinder-step').classList.add('hidden');
            document.getElementById('qr-scanner-receipt-step').classList.remove('hidden');

            renderAll();
            await pushAllToSupabase(true);
            showToast(`สแกนจ่ายร้านค้า ${merchantName} สำเร็จ!`, 'success');
        }

        function attemptForbiddenWithdraw() {
            showToast('ระบบบล็อกการถอนเงินสด! ยอดในกระเป๋าค่าสินค้าใช้สแกนจ่ายหน้าร้านค้าเท่านั้น', 'error');
        }

        async function withdrawShopperFee() {
            const activeUser = getActiveUser();
            const shopper = (activeUser && activeUser.role === 'shopper' ? activeUser : appState.users.find(u => u.role === 'shopper'));
            if (!shopper || (shopper.fee_available_wallet || 0) <= 0) {
                showToast('ยังไม่มียอดค่าฝากหิ้วที่พร้อมถอนในขณะนี้', 'info');
                return;
            }
            const amount = shopper.fee_available_wallet;
            shopper.fee_available_wallet = 0;

            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            appState.walletTransactions.unshift({
                tx_id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                order_id: 'FEE-PAYOUT',
                type: 'SHOPPER_FEE_WITHDRAWAL',
                bucket: 'SHOPPER_FEE_AVAILABLE',
                from_user: `${shopper.user_id} (${shopper.name})`,
                to_user: shopper.kyc_bank_account || 'BANK_ACCOUNT',
                amount: -amount,
                note: 'ถอนรายได้ค่าฝากหิ้วเข้าบัญชีธนาคาร',
                timestamp: timeStr
            });

            renderAll();
            await pushAllToSupabase(true);
            showToast(`โอนรายได้ค่าฝากหิ้ว ${formatCurrency(amount)} เข้าบัญชีธนาคารเรียบร้อยแล้ว!`, 'success');
        }

        // -------------------------------------------------------------
        // 7. USER PROFILE & KYC STATUS DISPLAY
        // -------------------------------------------------------------
        function renderProfilePage() {
            const user = getActiveUser();
            if (!user) return;

            document.getElementById('profile-role-label').textContent =
                user.role === 'shopper' ? 'ผู้รับฝากหิ้ว (Shopper)' :
                user.role === 'admin' ? 'แอดมินระบบ (Admin)' : 'ลูกค้าผู้ฝากซื้อ (Customer)';
            document.getElementById('profile-avatar-preview').src = user.avatar || AVATARS.ploy;
            document.getElementById('profile-display-name').textContent = user.name;
            document.getElementById('profile-bio-text').textContent = user.bio || '';
            document.getElementById('profile-kyc-badge').innerHTML = `<i data-lucide="shield-check" class="w-3 h-3"></i> ${user.kyc_status || 'VERIFIED'}`;

            const ratingBadge = document.getElementById('profile-rating-badge');
            if (ratingBadge) {
                if (user.role === 'shopper') {
                    ratingBadge.classList.remove('hidden');
                    ratingBadge.classList.add('inline-flex');
                    ratingBadge.innerHTML = `<i data-lucide="star" class="w-3 h-3 fill-current"></i> ${Number(user.rating || 5.0).toFixed(1)} ดาว (${user.rating_count || 0} รีวิว)`;
                } else {
                    ratingBadge.classList.add('hidden');
                }
            }

            const kycSec = document.getElementById('profile-kyc-section');
            if (kycSec) {
                if (user.role === 'shopper') {
                    kycSec.classList.remove('hidden');
                    if (isShopperKycApproved(user)) {
                        kycSec.className = 'mb-6 p-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 flex flex-wrap items-center justify-between gap-3';
                        kycSec.innerHTML = `
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0"><i data-lucide="badge-check" class="w-5 h-5"></i></div>
                                <div>
                                    <h4 class="font-bold text-sm text-emerald-950">ยืนยันตัวตนผู้รับฝากหิ้วสำเร็จแล้ว (KYC Approved)</h4>
                                    <p class="text-xs text-emerald-800">ชื่อจริง: ${user.kyc_fullname || user.name} • บัญชีรับเงิน: ${user.kyc_bank_account || '-'}</p>
                                </div>
                            </div>
                            <span class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">พร้อมโพสต์รับฝากซื้อ</span>
                        `;
                    } else if (isShopperKycPending(user)) {
                        kycSec.className = 'mb-6 p-5 rounded-2xl border-2 border-amber-300 bg-amber-50 flex flex-wrap items-center justify-between gap-3';
                        kycSec.innerHTML = `
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0"><i data-lucide="clock" class="w-5 h-5"></i></div>
                                <div>
                                    <h4 class="font-bold text-sm text-amber-950">⏳ อยู่ระหว่างรอแอดมินตรวจสอบเอกสารยืนยันตัวตน (KYC Pending)</h4>
                                    <p class="text-xs text-amber-800">ส่งข้อมูลเมื่อ ${user.kyc_submitted_at || 'สักครู่'} • เมื่อแอดมินกดยืนยันในระบบหลังบ้านแล้วจะปลดล็อกสิทธิ์โพสต์ทันที</p>
                                </div>
                            </div>
                            <button type="button" onclick="openKycModal()" class="px-4 py-2 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold transition">
                                แก้ไขเอกสารที่ส่ง
                            </button>
                        `;
                    } else {
                        kycSec.className = 'mb-6 p-5 rounded-2xl border-2 border-rose-300 bg-rose-50 flex flex-wrap items-center justify-between gap-3';
                        kycSec.innerHTML = `
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0"><i data-lucide="shield-alert" class="w-5 h-5"></i></div>
                                <div>
                                    <h4 class="font-bold text-sm text-rose-950">ต้องยืนยันตัวตน (Shopper KYC) ก่อนเริ่มโพสต์รับฝากซื้อ</h4>
                                    <p class="text-xs text-rose-800">กรุณาส่งข้อมูลบัตรประชาชนและเลขบัญชีรับเงินเพื่อให้แอดมินตรวจสอบ</p>
                                </div>
                            </div>
                            <button type="button" onclick="openKycModal()" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition">
                                ส่งยืนยันตัวตน KYC ทันที
                            </button>
                        `;
                    }
                } else {
                    kycSec.classList.add('hidden');
                }
            }

            const nameInput = document.getElementById('edit-profile-name');
            const bioInput = document.getElementById('edit-profile-bio');
            if (nameInput && document.activeElement !== nameInput) nameInput.value = user.name;
            if (bioInput && document.activeElement !== bioInput) bioInput.value = user.bio || '';

            const presetGrid = document.getElementById('preset-avatar-grid');
            if (presetGrid) {
                presetGrid.innerHTML = Object.entries(AVATARS).map(([key, src]) => `
                    <button type="button" onclick="selectPresetAvatar('${key}')" class="rounded-2xl overflow-hidden border-2 ${user.avatar === src ? 'border-indigo-600 ring-2 ring-indigo-200' : 'border-slate-200'} aspect-square bg-white hover:scale-105 transition">
                        <img src="${src}" alt="${key}" class="w-full h-full object-cover">
                    </button>
                `).join('');
            }

            const followedList = document.getElementById('profile-followed-list');
            if (followedList) {
                const followedStores = appState.stores.filter(s => (user.followed_store_ids || []).includes(s.id));
                if (followedStores.length === 0) {
                    followedList.innerHTML = `<p class="col-span-full text-xs text-slate-400 text-center py-6">ยังไม่มีโพสต์ที่คุณกดติดตาม</p>`;
                } else {
                    followedList.innerHTML = followedStores.map(s => `
                        <div class="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                            <div class="min-w-0">
                                <p class="font-bold text-xs text-slate-900 truncate">${s.title}</p>
                                <p class="text-[11px] text-slate-500">${s.location}</p>
                            </div>
                            <button onclick="navigateTo('storefront')" class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold shrink-0">ดูโพสต์</button>
                        </div>
                    `).join('');
                }
            }

            lucide.createIcons();
        }

        async function selectPresetAvatar(key) {
            const user = getActiveUser();
            if (!user || !AVATARS[key]) return;
            user.avatar = AVATARS[key];
            renderAll();
            await pushAllToSupabase(true);
            showToast('เปลี่ยนรูปโปรไฟล์เรียบร้อยแล้ว', 'success');
        }

        function handleProfilePhotoUpload(event) {
            const file = event.target.files[0];
            const user = getActiveUser();
            if (!file || !user) return;
            const reader = new FileReader();
            reader.onload = async function (e) {
                user.avatar = e.target.result;
                renderAll();
                await pushAllToSupabase(true);
                showToast('อัปโหลดรูปโปรไฟล์ใหม่เรียบร้อยแล้ว', 'success');
            };
            reader.readAsDataURL(file);
        }

        async function saveProfileDetails(e) {
            e.preventDefault();
            const user = getActiveUser();
            if (!user) return;
            user.name = document.getElementById('edit-profile-name').value.trim();
            user.bio = document.getElementById('edit-profile-bio').value.trim();
            renderAll();
            await pushAllToSupabase(true);
            showToast('บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว', 'success');
        }

        // -------------------------------------------------------------
        // 8. ADMIN AUTH, DATABASE MONITOR & AI ASSISTANT
        // -------------------------------------------------------------
        let adminAuthed = false;
        let currentDbSearchQuery = '';

        function adminLogin(e) {
            e.preventDefault();
            const u = document.getElementById('admin-user').value.trim();
            const p = document.getElementById('admin-pass').value;
            const err = document.getElementById('admin-err');
            if (u === 'admin@safehiew.th' && p === 'SafeHiew@2026') {
                adminAuthed = true;
                err.classList.add('hidden');
                const topLogout = document.getElementById('admin-logout-top-btn');
                if (topLogout) {
                    topLogout.classList.remove('hidden');
                    topLogout.classList.add('flex');
                }
                persistSessionLocally();
                navigateTo('admin');
                showToast('เข้าสู่ระบบผู้ดูแลระบบสำเร็จ', 'success');
            } else {
                err.textContent = 'อีเมลหรือรหัสผ่านแอดมินไม่ถูกต้อง';
                err.classList.remove('hidden');
            }
        }

        function adminLogout() {
            adminAuthed = false;
            const topLogout = document.getElementById('admin-logout-top-btn');
            if (topLogout) {
                topLogout.classList.add('hidden');
                topLogout.classList.remove('flex');
            }
            persistSessionLocally();
            navigateTo('storefront');
            showToast('ออกจากระบบแอดมินแล้ว', 'info');
        }

        function switchDbTab(tab) {
            appState.currentDbTab = tab;
            renderAdminDatabase();
        }

        function setDbQuery(q) {
            currentDbSearchQuery = q.toLowerCase();
            applyDbFilter();
        }

        function applyDbFilter() {
            const container = document.getElementById('db-table-container');
            if (!container) return;
            const rows = container.querySelectorAll('tbody tr');
            let visible = 0;
            rows.forEach(tr => {
                const match = !currentDbSearchQuery || tr.textContent.toLowerCase().includes(currentDbSearchQuery);
                tr.style.display = match ? '' : 'none';
                if (match) visible++;
            });
            const countEl = document.getElementById('db-count');
            if (countEl) countEl.textContent = `${visible} แถว`;
        }

        function exportDbCsv() {
            const container = document.getElementById('db-table-container');
            if (!container) return;
            const rows = Array.from(container.querySelectorAll('tr')).filter(tr => tr.style.display !== 'none');
            const csv = rows.map(tr => Array.from(tr.children).map(td => `"${td.innerText.replace(/\n/g, ' ').replace(/"/g, '""')}"`).join(',')).join('\n');
            const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `buymethings_${appState.currentDbTab}.csv`;
            link.click();
            showToast('ดาวน์โหลดไฟล์ CSV เรียบร้อยแล้ว', 'success');
        }

        async function loadDatabaseView(viewName = 'v_shopper_performance') {
    const container = document.getElementById('db-table-container');
    if (!container) return;
    if (!supabaseConfig.url || !supabaseConfig.key) {
        container.innerHTML = `<p class="text-xs text-rose-600 p-4">กรุณาเชื่อมต่อ Supabase URL และ Anon Key ด้านบนก่อนเพื่อดึงข้อมูลจาก View</p>`;
        return;
    }

    const viewOptions = [
        { id: 'v_shopper_performance', label: '1. v_shopper_performance (ผลงานร้านรับหิ้ว)' },
        { id: 'v_order_summary_by_status', label: '2. v_order_summary_by_status (สรุปยอดตามสถานะ)' },
        { id: 'v_post_category_stats', label: '3. v_post_category_stats (สถิติหมวดหมู่โพสต์)' },
        { id: 'v_transaction_ledger', label: '4. v_transaction_ledger (บัญชีธุรกรรมละเอียด)' },
        { id: 'v_merchant_scan_audit', label: '5. v_merchant_scan_audit (ตรวจสอบสแกนจ่ายร้านค้า)' },
        { id: 'v_shopper_reviews_detail', label: '6. v_shopper_reviews_detail (รายละเอียดรีวิว)' }
    ];

    container.innerHTML = `<p class="text-xs text-slate-500 p-4 animate-pulse">กำลังดึงข้อมูลจาก View: ${viewName}...</p>`;

    try {
        const res = await fetch(`${supabaseConfig.url}/rest/v1/${viewName}?select=*&limit=50`, {
            headers: { 'apikey': supabaseConfig.key, 'Authorization': `Bearer ${supabaseConfig.key}` }
        });
        const rows = await res.json();
        const cols = rows.length > 0 ? Object.keys(rows[0]) : [];

        const selectorHtml = `
            <div class="mb-4 flex flex-wrap items-center justify-between gap-2 bg-indigo-50/70 p-3 rounded-2xl border border-indigo-100">
                <div class="flex items-center gap-2">
                    <span class="text-xs font-bold text-indigo-900">เลือก Database View:</span>
                    <select onchange="loadDatabaseView(this.value)" class="px-3 py-1.5 text-xs font-mono font-bold rounded-xl border border-indigo-200 bg-white text-indigo-800">
                        ${viewOptions.map(v => `<option value="${v.id}" ${v.id === viewName ? 'selected' : ''}>${v.label}</option>`).join('')}
                    </select>
                </div>
                <span class="text-[11px] font-mono text-indigo-700">SELECT * FROM public.${viewName};</span>
            </div>
        `;

        if (rows.length === 0) {
            container.innerHTML = selectorHtml + `<p class="text-xs text-slate-500 text-center py-6">ไม่พบข้อมูลใน View นี้</p>`;
            return;
        }

        container.innerHTML = selectorHtml + `
            <table class="w-full text-left border-collapse text-xs">
                <thead>
                    <tr class="border-b border-slate-200 text-slate-600 font-mono bg-slate-50">
                        ${cols.map(c => `<th class="py-2.5 px-3">${c}</th>`).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    ${rows.map(r => `<tr>${cols.map(c => `<td class="py-2 px-3 font-mono text-[11px]">${r[c] ?? '-'}</td>`).join('')}</tr>`).join('')}
                </tbody>
            </table>
        `;
        applyDbFilter();
    } catch (err) {
        container.innerHTML = `<p class="text-xs text-rose-600 p-4">ดึงข้อมูล View ไม่สำเร็จ: ${err.message}</p>`;
    }
}

        function renderAdminDatabase() {
            const kpiUsers = document.getElementById('db-kpi-users');
            const kpiProd = document.getElementById('db-kpi-product');
            const kpiFee = document.getElementById('db-kpi-fee');
            const kpiPosts = document.getElementById('db-kpi-posts');

            const totalProd = appState.users.reduce((s, u) => s + (u.product_scan_wallet || 0), 0);
            const totalFee = appState.users.reduce((s, u) => s + (u.fee_pending_wallet || 0) + (u.fee_available_wallet || 0), 0);

            if (kpiUsers) kpiUsers.textContent = `${appState.users.length} บัญชี`;
            if (kpiProd) kpiProd.textContent = formatCurrency(totalProd);
            if (kpiFee) kpiFee.textContent = formatCurrency(totalFee);
            if (kpiPosts) kpiPosts.textContent = `${appState.stores.length} โพสต์`;

            document.querySelectorAll('.db-tab-btn').forEach(btn => {
                const isActive = btn.id === `db-tab-${appState.currentDbTab}`;
                btn.className = isActive
                    ? 'db-tab-btn px-4 py-2.5 text-xs font-mono font-bold rounded-t-xl border-t border-x bg-white text-indigo-700 border-slate-200 transition'
                    : 'db-tab-btn px-4 py-2.5 text-xs font-mono font-bold rounded-t-xl border-t border-x bg-slate-100 text-slate-600 border-transparent hover:text-slate-900 transition';
            });

            const container = document.getElementById('db-table-container');
            if (!container) return;

            const tab = appState.currentDbTab;
            if (tab === 'views') {
        loadDatabaseView('v_shopper_performance');
        return;
    }
            let html = '';

            if (tab === 'users') {
                html = `
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 text-slate-600 font-mono">
                                <th class="py-2.5 px-3">user_id</th>
                                <th class="py-2.5 px-3">name</th>
                                <th class="py-2.5 px-3">role</th>
                                <th class="py-2.5 px-3">kyc_details & doc</th>
                                <th class="py-2.5 px-3">kyc_status</th>
                                <th class="py-2.5 px-3">admin_action</th>
                                <th class="py-2.5 px-3">balances</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${appState.users.map(u => {
                                const isShopper = u.role === 'shopper';
                                const isPending = isShopperKycPending(u);
                                const isVerified = isShopperKycApproved(u);
                                return `
                                <tr>
                                    <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">${u.user_id}</td>
                                    <td class="py-2.5 px-3 font-semibold text-slate-900">${u.name}<br><span class="text-[11px] font-normal text-slate-400">${u.email || '-'} • ${u.phone || '-'}</span></td>
                                    <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isShopper ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${u.role}</span></td>
                                    <td class="py-2.5 px-3 text-slate-600">
                                        ${u.kyc_fullname ? `
                                            <div class="space-y-1">
                                                <div class="font-semibold text-slate-800">${u.kyc_fullname}</div>
                                                <div class="font-mono text-[11px]">ID: ${u.kyc_id_number || '-'}</div>
                                                <div class="text-[11px]">บัญชี: ${u.kyc_bank_account || '-'}</div>
                                                ${u.kyc_doc_image ? `<img src="${u.kyc_doc_image}" alt="KYC Doc" class="w-16 h-11 object-cover rounded-lg border border-slate-300 mt-1">` : ''}
                                            </div>
                                        ` : `<span class="text-slate-400 text-[11px]">ยังไม่มีเอกสารยืนยันตัวตน</span>`}
                                    </td>
                                    <td class="py-2.5 px-3 text-[11px] font-bold ${isVerified ? 'text-emerald-700' : isPending ? 'text-amber-700' : 'text-slate-600'}">${u.kyc_status}</td>
                                    <td class="py-2.5 px-3">
                                        ${isShopper ? `
                                            <div class="flex flex-wrap items-center gap-1.5">
                                                ${!isVerified ? `
                                                    <button type="button" onclick="approveShopperKycByAdmin('${u.user_id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-2xs transition">
                                                        ✓ อนุมัติ KYC
                                                    </button>
                                                ` : `
                                                    <span class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">อนุมัติแล้ว</span>
                                                `}
                                                ${isPending || isVerified ? `
                                                    <button type="button" onclick="rejectShopperKycByAdmin('${u.user_id}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-semibold transition">
                                                        ✕ ไม่อนุมัติ
                                                    </button>
                                                ` : ''}
                                            </div>
                                        ` : `<span class="text-[11px] text-slate-400">-</span>`}
                                    </td>
                                    <td class="py-2.5 px-3 font-mono text-[11px]">Main: ฿${u.main_balance ?? 0} | Scan: ฿${u.product_scan_wallet ?? 0} | Fee: ฿${(u.fee_pending_wallet ?? 0) + (u.fee_available_wallet ?? 0)}</td>
                                </tr>
                            `}).join('')}
                        </tbody>
                    </table>
                `;
            } else if (tab === 'posts') {
                html = `
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 text-slate-600 font-mono">
                                <th class="py-2.5 px-3">id</th>
                                <th class="py-2.5 px-3">post_type</th>
                                <th class="py-2.5 px-3">title</th>
                                <th class="py-2.5 px-3">author</th>
                                <th class="py-2.5 px-3">price / fee</th>
                                <th class="py-2.5 px-3">status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${appState.stores.map(s => `
                                <tr>
                                    <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">${s.id}</td>
                                    <td class="py-2.5 px-3 font-mono text-[11px]">${s.postType}</td>
                                    <td class="py-2.5 px-3 font-semibold text-slate-900">${s.title}</td>
                                    <td class="py-2.5 px-3">${s.authorName || s.shopperName}</td>
                                    <td class="py-2.5 px-3 font-mono">฿${s.itemPrice} / ฿${s.baseFee}</td>
                                    <td class="py-2.5 px-3 font-mono">${s.status}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            } else if (tab === 'orders') {
                html = `
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 text-slate-600 font-mono">
                                <th class="py-2.5 px-3">order_id</th>
                                <th class="py-2.5 px-3">store_name</th>
                                <th class="py-2.5 px-3">product</th>
                                <th class="py-2.5 px-3">fee</th>
                                <th class="py-2.5 px-3">total</th>
                                <th class="py-2.5 px-3">status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${appState.orders.map(o => `
                                <tr>
                                    <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">${o.order_id}</td>
                                    <td class="py-2.5 px-3 font-semibold">${o.store_name}</td>
                                    <td class="py-2.5 px-3 font-mono">฿${o.product_amount}</td>
                                    <td class="py-2.5 px-3 font-mono">฿${o.fee_amount}</td>
                                    <td class="py-2.5 px-3 font-mono font-bold">฿${o.total_amount}</td>
                                    <td class="py-2.5 px-3 font-mono">${o.status}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            } else if (tab === 'wallets') {
                html = `
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 text-slate-600 font-mono">
                                <th class="py-2.5 px-3">tx_id</th>
                                <th class="py-2.5 px-3">order_id</th>
                                <th class="py-2.5 px-3">type</th>
                                <th class="py-2.5 px-3">from -> to</th>
                                <th class="py-2.5 px-3">amount</th>
                                <th class="py-2.5 px-3">note</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${appState.walletTransactions.map(t => `
                                <tr>
                                    <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">${t.tx_id}</td>
                                    <td class="py-2.5 px-3 font-mono">${t.order_id}</td>
                                    <td class="py-2.5 px-3 font-mono text-[11px]">${t.type}</td>
                                    <td class="py-2.5 px-3 text-[11px]">${t.from_user} → ${t.to_user}</td>
                                    <td class="py-2.5 px-3 font-mono font-bold ${t.amount >= 0 ? 'text-emerald-700' : 'text-rose-600'}">${t.amount >= 0 ? '+' : ''}฿${t.amount}</td>
                                    <td class="py-2.5 px-3 text-slate-600">${t.note}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            } else {
                html = `
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 text-slate-600 font-mono">
                                <th class="py-2.5 px-3">scan_id</th>
                                <th class="py-2.5 px-3">order_id</th>
                                <th class="py-2.5 px-3">merchant_qr_name</th>
                                <th class="py-2.5 px-3">amount_paid</th>
                                <th class="py-2.5 px-3">timestamp</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${appState.merchantScanLogs.map(sc => `
                                <tr>
                                    <td class="py-2.5 px-3 font-mono font-bold text-emerald-700">${sc.scan_id}</td>
                                    <td class="py-2.5 px-3 font-mono">${sc.order_id}</td>
                                    <td class="py-2.5 px-3 font-semibold">${sc.merchant_qr_name}</td>
                                    <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">฿${sc.amount_paid}</td>
                                    <td class="py-2.5 px-3 font-mono">${sc.timestamp}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            }

            container.innerHTML = html;
            applyDbFilter();
        }

        function aiSubmit(e) {
            e.preventDefault();
            const input = document.getElementById('ai-input');
            const text = input.value.trim();
            if (!text) return;
            input.value = '';
            aiAsk(text);
        }

   // ============================================================================
// 1. บันทึก Gemini API Key ลงใน LocalStorage ของเบราว์เซอร์ (เพื่อความปลอดภัย ไม่ฝัง Key ในโค้ด)
// ============================================================================
function saveGeminiKey() {
    const input = document.getElementById('gemini-key-input');
    const key = input ? input.value.trim() : '';
    if (!key) {
        showToast('กรุณากรอก Gemini API Key ก่อนบันทึก', 'error');
        return;
    }
    localStorage.setItem('buymethings_gemini_key', key);
    showToast('บันทึก Gemini API Key ลงในเบราว์เซอร์เรียบร้อยแล้ว', 'success');
}

// ============================================================================
// 2. ระบบผู้ช่วย AI หลังบ้าน (แปลงคำถามเป็น SQL/View -> ดึงข้อมูลจริงจาก Supabase -> สรุปผลพร้อมหลักฐาน)
// ============================================================================
async function aiAsk(promptText) {
    const log = document.getElementById('ai-log');
    if (!log) return;

    // 2.1 แสดงข้อความคำถามฝั่งแอดมิน
    const userBubble = document.createElement('div');
    userBubble.className = 'flex justify-end';
    userBubble.innerHTML = `<div class="px-4 py-2 rounded-2xl bg-indigo-600 text-white text-xs max-w-[80%]">${promptText}</div>`;
    log.appendChild(userBubble);
    log.scrollTop = log.scrollHeight;

    // 2.2 แสดงสถานะกำลังประมวลผลฝั่ง AI
    const aiBubble = document.createElement('div');
    aiBubble.className = 'flex justify-start';
    aiBubble.innerHTML = `<div class="px-4 py-3 rounded-2xl bg-slate-100 text-slate-500 text-xs max-w-[90%] animate-pulse">กำลังวิเคราะห์คำถามและดึงข้อมูลจาก Supabase View...</div>`;
    log.appendChild(aiBubble);
    log.scrollTop = log.scrollHeight;

    const GEMINI_API_KEY = localStorage.getItem('buymethings_gemini_key') || '';
    let replyHtml = '';
    let sqlEvidence = '';
    let rawRows = [];

    try {
        if (!GEMINI_API_KEY) throw new Error('กรุณากรอกและบันทึก Gemini API Key ในช่องด้านบนก่อนใช้งาน');
        if (!supabaseConfig.url || !supabaseConfig.key) throw new Error('กรุณาเชื่อมต่อ Supabase URL และ Anon Key ก่อนใช้งาน AI Query');

        // 2.3 ขั้นตอนที่ 1: ให้ Gemini วิเคราะห์เจตนาคำถามและเลือก View / Table + Filter ที่เหมาะสม
        const routerPrompt = `คุณคือผู้ช่วยฐานข้อมูล PostgreSQL ของระบบ BuyMeThings เลือกแหล่งข้อมูลที่เหมาะสมที่สุด 1 รายการจากรายการต่อไปนี้เพื่อตอบคำถาม:
- v_order_summary_by_status (สรุปจำนวนคำสั่งซื้อ ยอดค่าสินค้า ยอดค่าฝากหิ้ว เฉลี่ย แยกตามสถานะ)
- v_shopper_performance (สรุปผลงานผู้รับฝากหิ้ว: shopper_name, rating, completed_orders, total_earned_fee, total_qr_scans)
- v_post_category_stats (สรุปโพสต์แยกตามหมวดหมู่: category_name, post_type, post_count, avg_item_price, avg_base_fee, total_followers)
- v_transaction_ledger (ประวัติธุรกรรม: tx_id, order_id, transaction_type, wallet_bucket, amount, timestamp)
- v_merchant_scan_audit (ตรวจสอบการสแกนจ่ายร้านค้า: scan_id, order_id, store_name, shopper_name, merchant_qr_name, amount_paid, budgeted_amount)
- v_shopper_reviews_detail (รีวิวลูกค้า: review_id, order_id, store_name, customer_name, shopper_name, rating, comment)
- safehiew_posts (ตารางโพสต์ทั้งหมด: id, title, category, status, item_price, base_fee, location)

ตอบกลับเป็น JSON เท่านั้น ห้ามมี Markdown:
{"source": "ชื่อ View หรือตารางที่เลือก", "filter": "พารามิเตอร์ PostgREST เช่น item_price=gt.1000 หรือเว้นว่างไว้", "sql_display": "คำสั่ง SQL SELECT ที่เทียบเท่า"}

คำถามผู้ใช้: ${promptText}`;

        const routeRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: routerPrompt }] }] })
        });
        const routeData = await routeRes.json();
        if (!routeRes.ok) throw new Error(routeData.error?.message || 'เชื่อมต่อ Gemini API ไม่สำเร็จ');

        const rawJson = (routeData.candidates?.[0]?.content?.parts?.[0]?.text || '{}').replace(/```json|```/g, '').trim();
        const plan = JSON.parse(rawJson);
        const sourceName = plan.source || 'v_order_summary_by_status';
        const filterQuery = plan.filter ? `&${plan.filter}` : '';
        sqlEvidence = plan.sql_display || `SELECT * FROM public.${sourceName};`;

        // 2.4 ขั้นตอนที่ 2: ดึงข้อมูลจริง (Raw Data) จาก Supabase REST API ตาม View/Table ที่เลือก
        const dbRes = await fetch(`${supabaseConfig.url}/rest/v1/${sourceName}?select=*${filterQuery}&limit=10`, {
            headers: { 'apikey': supabaseConfig.key, 'Authorization': `Bearer ${supabaseConfig.key}` }
        });
        if (!dbRes.ok) throw new Error(`ไม่สามารถดึงข้อมูลจาก ${sourceName} ได้`);
        rawRows = await dbRes.json();

        // 2.5 ขั้นตอนที่ 3: ให้ Gemini สรุปคำตอบภาษาไทยโดยอ้างอิงจากข้อมูลจริงที่ได้เท่านั้น
        const answerPrompt = `สรุปคำตอบเป็นภาษาไทยให้แอดมินอย่างกระชับ ชัดเจน โดยอ้างอิงจากผลลัพธ์ฐานข้อมูลจริงด้านล่างนี้เท่านั้น (ห้ามเดาข้อมูลเพิ่ม ใช้แท็ก <strong> และ <br> แทน Markdown):
คำถาม: ${promptText}
ข้อมูลจากฐานข้อมูล (${sourceName}): ${JSON.stringify(rawRows)}`;

        const ansRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: answerPrompt }] }] })
        });
        const ansData = await ansRes.json();
        const summaryText = (ansData.candidates?.[0]?.content?.parts?.[0]?.text || 'พบข้อมูลตามตารางด้านล่าง').replace(/\n/g, '<br>');

        // 2.6 สร้างตารางหลักฐานข้อมูลดิบ (Raw Data Table) และกล่องโค้ด SQL ประกอบคำตอบ
        let tableHtml = '';
        if (Array.isArray(rawRows) && rawRows.length > 0) {
            const cols = Object.keys(rawRows[0]).slice(0, 6);
            tableHtml = `
                <div class="mt-2.5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table class="w-full text-left border-collapse text-[11px] font-mono">
                        <thead class="bg-slate-100 text-slate-700 border-b border-slate-200">
                            <tr>${cols.map(c => `<th class="py-1.5 px-2">${c}</th>`).join('')}</tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${rawRows.map(r => `<tr>${cols.map(c => `<td class="py-1.5 px-2">${r[c] ?? '-'}</td>`).join('')}</tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        replyHtml = `
            <div>${summaryText}</div>
            <div class="mt-2.5 p-2.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto">
                <span class="text-slate-400 block text-[10px] mb-0.5">📌 หลักฐานการสืบค้น (View / SQL Executed):</span>
                ${sqlEvidence}
            </div>
            ${tableHtml}
        `;
    } catch (err) {
        replyHtml = `<span class="text-rose-600 font-semibold">⚠️ แจ้งเตือน:</span> ${err.message}`;
    }

    aiBubble.innerHTML = `<div class="px-4 py-3 rounded-2xl bg-slate-100 text-slate-800 text-xs max-w-[92%] leading-relaxed">${replyHtml}</div>`;
    log.scrollTop = log.scrollHeight;

    // 2.7 บันทึกประวัติการถาม-ตอบของ AI ลงตาราง safehiew_ai_chat_logs บน Supabase
    const stripHtml = h => h.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').trim();
    const logUserId = appState.users.some(u => u.user_id === appState.loggedInUserId) ? appState.loggedInUserId : null;
    sbUpsert('safehiew_ai_chat_logs', [{
        log_id: 'AI-' + Date.now(),
        user_id: logUserId,
        question: promptText,
        answer: stripHtml(replyHtml).slice(0, 2000)
    }]).catch(() => {});
}
        // -------------------------------------------------------------
        // 9. SUPABASE CLOUD SYNC HELPERS (FULL 6-TABLE TWO-WAY SYNC + SESSION PERSISTENCE)
        // -------------------------------------------------------------
        let supabaseConfig = {
    url: localStorage.getItem('buymethings_sb_url') || '',
    key: localStorage.getItem('buymethings_sb_key') || ''
};

        function persistSessionLocally() {
            try {
                if (appState.loggedInUserId) {
                    localStorage.setItem('buymethings_logged_user_id', appState.loggedInUserId);
                } else {
                    localStorage.removeItem('buymethings_logged_user_id');
                }
                localStorage.setItem('buymethings_admin_authed', adminAuthed ? '1' : '0');
                localStorage.setItem('buymethings_local_state_backup', JSON.stringify({
                    users: appState.users,
                    stores: appState.stores,
                    orders: appState.orders,
                    chatMessages: appState.chatMessages,
                    walletTransactions: appState.walletTransactions,
                    merchantScanLogs: appState.merchantScanLogs
                }));
            } catch (e) {
                console.warn('Local backup skipped:', e);
            }
        }

        function restoreLocalBackup() {
            try {
                const raw = localStorage.getItem('buymethings_local_state_backup');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed.users)) appState.users = parsed.users;
                    if (Array.isArray(parsed.stores)) appState.stores = parsed.stores;
                    if (Array.isArray(parsed.orders)) appState.orders = parsed.orders;
                    if (Array.isArray(parsed.chatMessages) && parsed.chatMessages.length > 0) appState.chatMessages = parsed.chatMessages;
                    if (Array.isArray(parsed.walletTransactions)) appState.walletTransactions = parsed.walletTransactions;
                    if (Array.isArray(parsed.merchantScanLogs)) appState.merchantScanLogs = parsed.merchantScanLogs;
                }
                const savedUserId = localStorage.getItem('buymethings_logged_user_id');
                if (savedUserId && appState.users.some(u => u.user_id === savedUserId)) {
                    appState.loggedInUserId = savedUserId;
                    const u = appState.users.find(x => x.user_id === savedUserId);
                    if (u) appState.currentRole = u.role;
                }
                if (localStorage.getItem('buymethings_admin_authed') === '1') {
                    adminAuthed = true;
                    const topLogout = document.getElementById('admin-logout-top-btn');
                    if (topLogout) {
                        topLogout.classList.remove('hidden');
                        topLogout.classList.add('flex');
                    }
                }
            } catch (e) {
                console.warn('Restore local backup failed:', e);
            }
        }

        function updateSupabaseStatusUi() {
            const connected = Boolean(supabaseConfig.url && supabaseConfig.key);
            const topLbl = document.getElementById('sb-status-label');
            const badge = document.getElementById('sb-inline-status-badge');
            const uIn = document.getElementById('sb-url-input');
            const kIn = document.getElementById('sb-key-input');

            if (uIn && supabaseConfig.url) uIn.value = supabaseConfig.url;
            if (kIn && supabaseConfig.key) kIn.value = supabaseConfig.key;

            if (topLbl) topLbl.textContent = connected ? 'Supabase เชื่อมต่อแล้ว' : 'เชื่อมต่อ Supabase & SQL';
            if (badge) {
                badge.textContent = connected
                    ? 'สถานะ: เชื่อมต่อ Supabase Cloud สำเร็จ (ซิงก์อัตโนมัติ)'
                    : 'สถานะ: ยังไม่ได้เชื่อมต่อ Cloud (ทำงานโหมด Local)';
            }
        }

        async function saveSupabaseCredentials(e) {
            e.preventDefault();
            supabaseConfig.url = document.getElementById('sb-url-input').value.trim().replace(/\/$/, '');
            supabaseConfig.key = document.getElementById('sb-key-input').value.trim();
            localStorage.setItem('buymethings_sb_url', supabaseConfig.url);
            localStorage.setItem('buymethings_sb_key', supabaseConfig.key);
            updateSupabaseStatusUi();
            if (appState.users.length === 0 && appState.stores.length === 0 && appState.orders.length === 0) {
                await pullFromSupabase(false);
            } else {
                await pushAllToSupabase(false);
            }
        }

        function disconnectSupabase() {
            supabaseConfig = { url: '', key: '' };
            localStorage.removeItem('buymethings_sb_url');
            localStorage.removeItem('buymethings_sb_key');
            updateSupabaseStatusUi();
            showToast('ตัดการเชื่อมต่อ Supabase Cloud แล้ว', 'info');
        }

        function copySupabaseSql() {
            const sqlText = document.getElementById('sb-sql-snippet')?.innerText || '';
            const ta = document.createElement('textarea');
            ta.value = sqlText;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast('คัดลอกโค้ด SQL 17 ตารางเรียบร้อยแล้ว!', 'success');
        }

        async function sbUpsert(table, rows, ignoreDuplicates = false) {
            if (!supabaseConfig.url || !supabaseConfig.key || !rows || rows.length === 0) return;
            const res = await fetch(`${supabaseConfig.url}/rest/v1/${table}`, {
                method: 'POST',
                headers: {
                    'apikey': supabaseConfig.key,
                    'Authorization': `Bearer ${supabaseConfig.key}`,
                    'Content-Type': 'application/json',
                    'Prefer': ignoreDuplicates ? 'resolution=ignore-duplicates' : 'resolution=merge-duplicates'
                },
                body: JSON.stringify(rows)
            });
            if (!res.ok) {
                const errText = await res.text();
                throw new Error(`${table}: ${errText || res.statusText}`);
            }
        }

        // ลบแถวใน Cloud ที่ไม่มีในหน้าเว็บแล้ว (ใช้กับตารางที่ซิงก์แบบสะท้อนข้อมูล เช่น safehiew_follows)
        async function sbPruneMissing(table, pkCol, keepIds) {
            if (!supabaseConfig.url || !supabaseConfig.key) return;
            const headers = { 'apikey': supabaseConfig.key, 'Authorization': `Bearer ${supabaseConfig.key}` };
            const res = await fetch(`${supabaseConfig.url}/rest/v1/${table}?select=${pkCol}`, { headers });
            if (!res.ok) return;
            const keep = new Set(keepIds);
            const stale = (await res.json()).map(r => r[pkCol]).filter(id => !keep.has(id));
            for (let i = 0; i < stale.length; i += 50) {
                const chunk = stale.slice(i, i + 50).map(id => `"${String(id).replace(/"/g, '')}"`).join(',');
                await fetch(`${supabaseConfig.url}/rest/v1/${table}?${pkCol}=in.(${encodeURIComponent(chunk)})`, { method: 'DELETE', headers });
            }
        }

        async function sbDeleteRow(table, pkCol, pkVal) {
            if (!supabaseConfig.url || !supabaseConfig.key || !pkVal) return;
            try {
                await fetch(`${supabaseConfig.url}/rest/v1/${table}?${pkCol}=eq.${encodeURIComponent(pkVal)}`, {
                    method: 'DELETE',
                    headers: {
                        'apikey': supabaseConfig.key,
                        'Authorization': `Bearer ${supabaseConfig.key}`
                    }
                });
            } catch (e) {
                console.warn('Delete row warning:', e);
            }
        }

        async function pushAllToSupabase(silent = false) {
            persistSessionLocally();
            if (!supabaseConfig.url || !supabaseConfig.key) {
                if (!silent) showToast('กรุณากรอก Supabase Project URL และ Anon Key ก่อน', 'info');
                return;
            }
            try {
                // ตัวช่วยผูก Foreign Key: ถ้าอ้างอิงไม่พบในตารางต้นทาง จะส่งเป็น null เพื่อไม่ให้ชนข้อจำกัดของฐานข้อมูล
                const userIds = new Set(appState.users.map(u => u.user_id));
                const postIds = new Set(appState.stores.map(s => s.id));
                const orderIds = new Set(appState.orders.map(o => o.order_id));
                const fkUser = id => (id && userIds.has(id)) ? id : null;
                const fkPost = id => (id && postIds.has(id)) ? id : null;
                const fkOrder = id => (id && orderIds.has(id)) ? id : null;
                const userIdFromLabel = label => {
                    if (!label) return null;
                    const u = appState.users.find(x => label === x.user_id || label.startsWith(x.user_id + ' ('));
                    return u ? u.user_id : null;
                };

                // ลงทะเบียนค่าอ้างอิง (role / หมวดหมู่ / สถานะ / ประเภทธุรกรรม ฯลฯ) ก่อน เพื่อให้ FK ไปยังตารางอ้างอิงผ่านเสมอ
                const asLookup = (codes, labels = {}) => [...new Set(codes.filter(Boolean))].map(c => ({ code: c, label: labels[c] || c }));
                const statusLabels = Object.fromEntries(Object.entries(STATUS_BADGES).map(([k, v]) => [k, v.text]));
                await Promise.all([
                    sbUpsert('safehiew_roles', asLookup(['customer', 'shopper', 'admin', ...appState.users.map(u => u.role || 'customer')]), true),
                    sbUpsert('safehiew_categories', asLookup(['limited', ...appState.stores.map(s => s.category)], CATEGORY_LABELS), true),
                    sbUpsert('safehiew_post_statuses', asLookup(['OPEN', ...appState.stores.map(s => s.status)], statusLabels), true),
                    sbUpsert('safehiew_order_statuses', asLookup(['PENDING_PAYMENT', ...appState.orders.map(o => o.status)]), true),
                    sbUpsert('safehiew_transaction_types', asLookup(appState.walletTransactions.map(t => t.type)), true),
                    sbUpsert('safehiew_wallet_buckets', asLookup(appState.walletTransactions.map(t => t.bucket)), true),
                    sbUpsert('safehiew_payment_rails', asLookup(['THAI_QR_SCAN_ONLY', ...appState.merchantScanLogs.map(sc => sc.payment_rail)]), true)
                ]);

                await sbUpsert('safehiew_users', appState.users.map(u => ({
                    user_id: u.user_id,
                    name: u.name,
                    email: u.email || null,
                    phone: u.phone || null,
                    password: u.password || null,
                    address: u.address || null,
                    role: u.role || 'customer',
                    bio: u.bio || null,
                    avatar: u.avatar || null,
                    kyc_verified: Boolean(u.kyc_verified),
                    kyc_status: u.kyc_status || 'VERIFIED_BASIC',
                    kyc_fullname: u.kyc_fullname || null,
                    kyc_id_number: u.kyc_id_number || null,
                    kyc_bank_name: u.kyc_bank_name || null,
                    kyc_bank_account: u.kyc_bank_account || null,
                    kyc_doc_image: u.kyc_doc_image || null,
                    kyc_submitted_at: u.kyc_submitted_at || null,
                    rating: Number(u.rating ?? 5.0),
                    rating_count: Number(u.rating_count ?? 0),
                    main_balance: Number(u.main_balance ?? 0),
                    product_scan_wallet: Number(u.product_scan_wallet ?? 0),
                    fee_pending_wallet: Number(u.fee_pending_wallet ?? 0),
                    fee_available_wallet: Number(u.fee_available_wallet ?? 0),
                    followed_store_ids: Array.isArray(u.followed_store_ids) ? u.followed_store_ids : []
                })));

                await sbUpsert('safehiew_posts', appState.stores.map(s => ({
                    id: s.id,
                    post_type: s.postType || 'SHOPPER_OFFER',
                    title: s.title,
                    category: s.category || 'limited',
                    status: s.status || 'OPEN',
                    item_price: Number(s.itemPrice ?? 0),
                    base_fee: Number(s.baseFee ?? 0),
                    followers_count: Number(s.followersCount ?? 0),
                    image: s.image || null,
                    author_id: fkUser(s.authorId),
                    author_name: s.authorName || null,
                    author_role: s.authorRole || null,
                    shopper_id: fkUser(s.shopperId),
                    shopper_name: s.shopperName || null,
                    shopper_avatar: s.shopperAvatar || null,
                    location: s.location || '',
                    description: s.description || ''
                })));

                await sbUpsert('safehiew_orders', appState.orders.map(o => ({
                    order_id: o.order_id,
                    post_id: fkPost(o.post_id),
                    customer_id: fkUser(o.customer_id),
                    shopper_id: fkUser(o.shopper_id),
                    shopper_name: o.shopper_name || null,
                    store_name: o.store_name || '',
                    items: o.items || '',
                    product_amount: Number(o.product_amount ?? 0),
                    fee_amount: Number(o.fee_amount ?? 0),
                    total_amount: Number(o.total_amount ?? 0),
                    status: o.status || 'PENDING_PAYMENT',
                    rated: Boolean(o.rated),
                    rating_given: o.rating_given != null ? Number(o.rating_given) : null,
                    rating_comment: o.rating_comment || null,
                    created_at: o.created_at || ''
                })));

                await sbUpsert('safehiew_transactions', appState.walletTransactions.map(t => ({
                    tx_id: t.tx_id,
                    order_id: fkOrder(t.order_id),
                    type: t.type || null,
                    bucket: t.bucket || null,
                    from_user: t.from_user || '',
                    from_user_id: userIdFromLabel(t.from_user),
                    to_user: t.to_user || '',
                    to_user_id: userIdFromLabel(t.to_user),
                    amount: Number(t.amount ?? 0),
                    note: t.note || '',
                    timestamp: t.timestamp || ''
                })));

                await sbUpsert('safehiew_scans', appState.merchantScanLogs.map(sc => ({
                    scan_id: sc.scan_id,
                    order_id: fkOrder(sc.order_id),
                    shopper_id: fkUser(sc.shopper_id),
                    merchant_qr_name: sc.merchant_qr_name || '',
                    amount_paid: Number(sc.amount_paid ?? 0),
                    payment_rail: sc.payment_rail || 'THAI_QR_SCAN_ONLY',
                    timestamp: sc.timestamp || ''
                })));

                await sbUpsert('safehiew_messages', appState.chatMessages.map(m => ({
                    id: m.id,
                    sender: m.sender || 'customer',
                    sender_id: fkUser(m.senderId),
                    sender_name: m.senderName || '',
                    text: m.text || null,
                    order_id: fkOrder(m.orderId),
                    store_name: m.storeName || null,
                    items: m.items || null,
                    product_amount: m.productAmount != null ? Number(m.productAmount) : null,
                    fee_amount: m.feeAmount != null ? Number(m.feeAmount) : null,
                    total_amount: m.totalAmount != null ? Number(m.totalAmount) : null,
                    time: m.time || ''
                })));

                // ตารางเสริม: ติดตามโพสต์ / รีวิว / คำขอ KYC (สร้างจากข้อมูลที่มีอยู่ในหน้าเว็บ)
                const followRows = [];
                appState.users.forEach(u => {
                    (Array.isArray(u.followed_store_ids) ? u.followed_store_ids : []).forEach(pid => {
                        if (postIds.has(pid)) followRows.push({ follow_id: `FL-${u.user_id}-${pid}`, user_id: u.user_id, post_id: pid });
                    });
                });
                await sbUpsert('safehiew_follows', followRows);
                if (appState.users.length > 0) await sbPruneMissing('safehiew_follows', 'follow_id', followRows.map(f => f.follow_id));

                await sbUpsert('safehiew_reviews', appState.orders
                    .filter(o => o.rated && o.rating_given != null)
                    .map(o => ({
                        review_id: `RV-${o.order_id}`,
                        order_id: o.order_id,
                        reviewer_id: fkUser(o.customer_id),
                        reviewee_id: fkUser(o.shopper_id),
                        rating: Math.min(5, Math.max(1, Number(o.rating_given) || 5)),
                        comment: o.rating_comment || null
                    })));

                await sbUpsert('safehiew_kyc_submissions', appState.users
                    .filter(u => u.kyc_fullname || u.kyc_id_number || u.kyc_bank_account)
                    .map(u => ({
                        kyc_id: `KYC-${u.user_id}`,
                        user_id: u.user_id,
                        fullname: u.kyc_fullname || null,
                        id_number: u.kyc_id_number || null,
                        bank_name: u.kyc_bank_name || null,
                        bank_account: u.kyc_bank_account || null,
                        doc_image: u.kyc_doc_image || null,
                        status: u.kyc_status || null,
                        submitted_at: u.kyc_submitted_at || null
                    })));

                if (!silent) showToast('อัปโหลดข้อมูลทั้งหมด 17 ตารางขึ้น Supabase เรียบร้อยแล้ว!', 'success');
            } catch (err) {
                if (!silent) showToast('เกิดข้อผิดพลาดในการซิงก์ Supabase: ' + err.message, 'error');
                else console.error('Auto-sync Supabase error:', err);
            }
        }

        async function pullFromSupabase(silent = false) {
            if (!supabaseConfig.url || !supabaseConfig.key) {
                if (!silent) showToast('ยังไม่ได้เชื่อมต่อ Supabase Cloud (ตั้งค่าได้ที่หน้าแอดมิน)', 'info');
                return;
            }
            try {
                const headers = {
                    'apikey': supabaseConfig.key,
                    'Authorization': `Bearer ${supabaseConfig.key}`
                };
                const [uRes, pRes, oRes, txRes, scRes, msgRes] = await Promise.all([
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_users?select=*&order=created_at.asc`, { headers }),
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_posts?select=*&order=created_at.desc`, { headers }),
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_orders?select=*`, { headers }),
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_transactions?select=*`, { headers }),
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_scans?select=*`, { headers }),
                    fetch(`${supabaseConfig.url}/rest/v1/safehiew_messages?select=*&order=created_at.asc`, { headers })
                ]);

                if (uRes.ok) {
                    const users = await uRes.json();
                    if (Array.isArray(users)) {
                        appState.users = users.map(u => {
                            const isVerified = u.kyc_verified === true || Boolean(u.kyc_status && u.kyc_status.includes('KYC_VERIFIED'));
                            return {
                                ...u,
                                avatar: u.avatar || (u.role === 'shopper' ? AVATARS.may : AVATARS.ploy),
                                bio: u.bio || (u.phone ? `เบอร์โทร: ${u.phone}${u.address ? ' • ' + u.address : ''}` : 'สมาชิก BuyMeThings'),
                                kyc_verified: isVerified,
                                rating: Number(u.rating ?? 5.0),
                                rating_count: Number(u.rating_count ?? 0),
                                main_balance: Number(u.main_balance ?? 0),
                                product_scan_wallet: Number(u.product_scan_wallet ?? 0),
                                fee_pending_wallet: Number(u.fee_pending_wallet ?? 0),
                                fee_available_wallet: Number(u.fee_available_wallet ?? 0),
                                followed_store_ids: Array.isArray(u.followed_store_ids) ? u.followed_store_ids : []
                            };
                        });
                    }
                }
                if (pRes.ok) {
                    const posts = await pRes.json();
                    if (Array.isArray(posts)) {
                        appState.stores = posts.map(p => ({
                            id: p.id,
                            postType: p.post_type || 'SHOPPER_OFFER',
                            title: p.title,
                            category: p.category || 'limited',
                            status: p.status || 'OPEN',
                            itemPrice: Number(p.item_price || 0),
                            baseFee: Number(p.base_fee || 0),
                            followersCount: Number(p.followers_count || 0),
                            image: p.image || PRODUCT_IMAGES.popmart,
                            authorId: p.author_id,
                            authorName: p.author_name,
                            authorRole: p.author_role,
                            shopperId: p.shopper_id || '',
                            shopperName: p.shopper_name,
                            shopperAvatar: p.shopper_avatar || AVATARS.may,
                            location: p.location || '',
                            description: p.description || ''
                        }));
                    }
                }
                if (oRes.ok) {
                    const orders = await oRes.json();
                    if (Array.isArray(orders)) {
                        appState.orders = orders.map(o => ({
                            ...o,
                            shopper_id: o.shopper_id || 'SHOPPER-OPEN',
                            product_amount: Number(o.product_amount || 0),
                            fee_amount: Number(o.fee_amount || 0),
                            total_amount: Number(o.total_amount || 0),
                            rated: Boolean(o.rated),
                            rating_given: o.rating_given != null ? Number(o.rating_given) : undefined
                        }));
                    }
                }
                if (txRes.ok) {
                    const txs = await txRes.json();
                    if (Array.isArray(txs)) {
                        appState.walletTransactions = txs.map(t => ({
                            ...t,
                            type: t.type || '',
                            bucket: t.bucket || '',
                            order_id: t.order_id || (t.type === 'QR_WALLET_TOPUP' ? 'WALLET-TOPUP' : t.type === 'SHOPPER_FEE_WITHDRAWAL' ? 'FEE-PAYOUT' : ''),
                            amount: Number(t.amount || 0)
                        }));
                    }
                }
                if (scRes.ok) {
                    const scans = await scRes.json();
                    if (Array.isArray(scans)) {
                        appState.merchantScanLogs = scans.map(sc => ({
                            ...sc,
                            order_id: sc.order_id || 'DIRECT-SCAN',
                            amount_paid: Number(sc.amount_paid || 0)
                        }));
                    }
                }
                if (msgRes.ok) {
                    const msgs = await msgRes.json();
                    if (Array.isArray(msgs) && msgs.length > 0) {
                        appState.chatMessages = msgs.map(m => ({
                            id: m.id,
                            sender: m.sender || 'customer',
                            senderId: m.sender_id || undefined,
                            senderName: m.sender_name || '',
                            text: m.text || '',
                            orderId: m.order_id || undefined,
                            storeName: m.store_name || undefined,
                            items: m.items || undefined,
                            productAmount: m.product_amount != null ? Number(m.product_amount) : undefined,
                            feeAmount: m.fee_amount != null ? Number(m.fee_amount) : undefined,
                            totalAmount: m.total_amount != null ? Number(m.total_amount) : undefined,
                            time: m.time || ''
                        }));
                    }
                }

                // Re-bind active logged-in user if restored from localStorage
                const savedUserId = localStorage.getItem('buymethings_logged_user_id');
                if (savedUserId && appState.users.some(u => u.user_id === savedUserId)) {
                    appState.loggedInUserId = savedUserId;
                    const activeU = appState.users.find(u => u.user_id === savedUserId);
                    if (activeU) appState.currentRole = activeU.role;
                }

                persistSessionLocally();
                renderAll();
                if (!silent) showToast('ดึงข้อมูลล่าสุดครบทุกตารางจาก Supabase เรียบร้อยแล้ว!', 'success');
            } catch (err) {
                if (!silent) showToast('ดึงข้อมูลจาก Supabase ไม่สำเร็จ: ' + err.message, 'error');
                else console.warn('Auto-pull Supabase warning:', err);
            }
        }

        // -------------------------------------------------------------
        // 10. GLOBAL RENDER & UTILITIES
        // -------------------------------------------------------------
        function formatCurrency(num) {
            return '฿' + Number(num || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toast-container');
            if (!container) return;
            const toast = document.createElement('div');
            const colors = {
                success: 'bg-emerald-600 text-white border-emerald-500',
                error: 'bg-rose-600 text-white border-rose-500',
                info: 'bg-slate-900 text-white border-slate-700'
            };
            toast.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-lg border text-xs font-semibold flex items-center gap-2 transition transform translate-y-0 ${colors[type] || colors.info}`;
            toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info'}" class="w-4 h-4 shrink-0"></i><span>${message}</span>`;
            container.appendChild(toast);
            lucide.createIcons();
            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3800);
        }

        function renderHeaderStatus() {
            const user = getActiveUser();
            const pill = document.getElementById('current-user-pill');
            const switchBtn = document.getElementById('switch-role-banner-btn');
            const quickPay = document.getElementById('quick-pay-btn');

            if (pill) {
                if (user) {
                    const roleTxt = user.role === 'shopper' ? 'ผู้รับฝากหิ้ว' : user.role === 'admin' ? 'แอดมิน' : 'ผู้ฝากซื้อ';
                    pill.innerHTML = `<img src="${user.avatar || AVATARS.ploy}" class="w-4 h-4 rounded-full object-cover"> <span>${user.name} (${roleTxt})</span> <span class="text-indigo-600 underline ml-1">โปรไฟล์</span>`;
                } else {
                    pill.innerHTML = `<i data-lucide="user-x" class="w-3.5 h-3.5 text-amber-600"></i> <span>สถานะ: ยังไม่เข้าสู่ระบบ</span> <span class="text-indigo-600 underline ml-1">สมัครสมาชิก / ล็อกอิน</span>`;
                }
            }

            if (switchBtn) {
                if (user && user.role !== 'admin') {
                    switchBtn.classList.remove('hidden');
                    switchBtn.classList.add('inline-flex');
                } else {
                    switchBtn.classList.add('hidden');
                    switchBtn.classList.remove('inline-flex');
                }
            }

            if (quickPay) {
                const hasPending = appState.orders.some(o => o.status === 'PENDING_PAYMENT');
                if (hasPending) {
                    quickPay.classList.remove('hidden');
                    quickPay.classList.add('inline-flex');
                } else {
                    quickPay.classList.add('hidden');
                    quickPay.classList.remove('inline-flex');
                }
            }
        }

        function renderAll() {
            renderHeaderStatus();
            renderStores();
            renderChat();
            renderPaymentPage();
            renderWalletPage();
            renderProfilePage();
            renderAdminDatabase();
            updateSupabaseStatusUi();
            lucide.createIcons();
        }

        function resetDemoData() {
            appState = JSON.parse(JSON.stringify(INITIAL_STATE));
            adminAuthed = false;
            localStorage.removeItem('buymethings_local_state_backup');
            localStorage.removeItem('buymethings_logged_user_id');
            localStorage.removeItem('buymethings_admin_authed');
            navigateTo('login');
            showToast('รีเซ็ตระบบกลับสู่ค่าเริ่มต้น (ข้อมูลว่างเปล่า) เรียบร้อยแล้ว', 'info');
        }

        
        // Default demo seed data when no local backup or cloud data exists yet
        function seedDefaultDemoIfEmpty() {
            if (appState.users.length === 0 && appState.stores.length === 0) {
                appState.users = [
                    {
                        user_id: 'USR-001',
                        name: 'พลอยไพลิน ใจดี',
                        email: 'ploy@buymethings.th',
                        phone: '089-111-2233',
                        password: 'password123',
                        role: 'customer',
                        bio: 'ชอบสะสมกล่องสุ่มและขนมร้านดัง สยาม-บรรทัดทอง',
                        avatar: AVATARS.ploy,
                        kyc_verified: true,
                        kyc_status: 'VERIFIED_BASIC',
                        main_balance: 5000,
                        product_scan_wallet: 0,
                        fee_pending_wallet: 0,
                        fee_available_wallet: 0,
                        followed_store_ids: ['store-1']
                    },
                    {
                        user_id: 'USR-002',
                        name: 'เมย์ รับหิ้วสยาม (Verified)',
                        email: 'may@buymethings.th',
                        phone: '081-444-5566',
                        password: 'password123',
                        role: 'shopper',
                        bio: 'รับหิ้วประจำ Siam Center / Paragon / CentralWorld ส่งไวแพ็คแน่น',
                        avatar: AVATARS.may,
                        kyc_verified: true,
                        kyc_status: 'KYC_VERIFIED (แอดมินอนุมัติแล้ว)',
                        kyc_fullname: 'เมธาวี รักบริการ',
                        kyc_id_number: '1100800123456',
                        kyc_bank_name: 'ธ.กสิกรไทย (KBANK)',
                        kyc_bank_account: 'ธ.กสิกรไทย (KBANK) 098-2-11223-4',
                        rating: 4.95,
                        rating_count: 28,
                        main_balance: 1000,
                        product_scan_wallet: 760,
                        fee_pending_wallet: 100,
                        fee_available_wallet: 450,
                        followed_store_ids: []
                    }
                ];
                appState.stores = [
                    {
                        id: 'store-1',
                        postType: 'SHOPPER_OFFER',
                        title: 'Pop Mart Thailand - กล่องสุ่ม Crybaby & Labubu รอบบ่ายวันนี้',
                        category: 'limited',
                        status: 'OPEN',
                        itemPrice: 380,
                        baseFee: 50,
                        followersCount: 42,
                        image: PRODUCT_IMAGES.popmart,
                        authorId: 'USR-002',
                        authorName: 'เมย์ รับหิ้วสยาม (Verified)',
                        authorRole: 'shopper',
                        shopperId: 'USR-002',
                        shopperName: 'เมย์ รับหิ้วสยาม (Verified)',
                        shopperAvatar: AVATARS.may,
                        location: 'Siam Center ชั้น G กรุงเทพฯ',
                        description: 'ถึงหน้าร้านแล้ว คิวไม่ยาว เลือกเช็คการ์ดหรือยกบ็อกซ์ได้ ออกใบเสร็จตัวจริงให้ทุกออเดอร์'
                    },
                    {
                        id: 'store-2',
                        postType: 'SHOPPER_OFFER',
                        title: 'Butterbear คุกกี้เนยสด & กระเป๋าผ้าคอลเลกชันใหม่',
                        category: 'food',
                        status: 'CLOSING_SOON',
                        itemPrice: 690,
                        baseFee: 80,
                        followersCount: 89,
                        image: PRODUCT_IMAGES.butterbear,
                        authorId: 'USR-002',
                        authorName: 'เมย์ รับหิ้วสยาม (Verified)',
                        authorRole: 'shopper',
                        shopperId: 'USR-002',
                        shopperName: 'เมย์ รับหิ้วสยาม (Verified)',
                        shopperAvatar: AVATARS.may,
                        location: 'Emsphere ชั้น G สุขุมวิท',
                        description: 'รับอีก 3 ออเดอร์สุดท้ายก่อนปิดรอบวันนี้ จัดส่งแมสเซนเจอร์หรือ Flash ได้ทั่วไทย'
                    },
                    {
                        id: 'store-3',
                        postType: 'CUSTOMER_REQUEST',
                        title: 'ตามหาร้านรับหิ้ว ขนมปังเนยโสด After You เซ็ต 3 กล่อง',
                        category: 'food',
                        status: 'OPEN',
                        itemPrice: 390,
                        baseFee: 70,
                        followersCount: 12,
                        image: PRODUCT_IMAGES.afteryou,
                        authorId: 'USR-001',
                        authorName: 'พลอยไพลิน ใจดี',
                        authorRole: 'customer',
                        shopperId: '',
                        shopperName: 'รอผู้รับฝากเสนอรับงาน',
                        shopperAvatar: AVATARS.ploy,
                        location: 'Siam Paragon / CentralWorld',
                        description: 'ต้องการรสนมโสด 2 กล่อง ชาไทย 1 กล่อง ส่งแถวปทุมวันหรือนัดรับ BTS ได้ค่ะ'
                    }
                ];
                appState.orders = [
                    {
                        order_id: 'ORD-2026-001',
                        customer_id: 'USR-001',
                        shopper_id: 'USR-002',
                        shopper_name: 'เมย์ รับหิ้วสยาม (Verified)',
                        store_name: 'Pop Mart Thailand - Siam Center',
                        items: 'กล่องสุ่ม Crybaby Crying Again (2 กล่อง)',
                        product_amount: 760,
                        fee_amount: 100,
                        total_amount: 860,
                        status: 'ESCROW_FUNDED',
                        rated: false,
                        created_at: '10:30'
                    }
                ];
            }
        }

        window.addEventListener('DOMContentLoaded', async () => {
    restoreLocalBackup();
    // ลบบรรทัด seedDefaultDemoIfEmpty(); ออก
    if (supabaseConfig.url && supabaseConfig.key) {
        await pullFromSupabase(true);
    }
    if (appState.loggedInUserId) {
        navigateTo('storefront');
    } else if (adminAuthed) {
        navigateTo('admin');
    } else {
        navigateTo('login');
    }
});
