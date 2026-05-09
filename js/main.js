/**
 * main.js — Shared JavaScript
 * 一般社団法人 日本文化教育発信機構
 */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. Navigation — Active Link Highlight
       ===================================================== */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link[data-page]");

    navLinks.forEach((link) => {
        const page = link.getAttribute("data-page");
        if (page === currentPage || (currentPage === "" && page === "index.html")) {
            link.classList.add("active");
            link.classList.remove("opacity-70");
        }
    });

    /* =====================================================
       2. Navigation — Scroll Shrink Effect
       ===================================================== */
    const nav = document.querySelector("nav#main-nav");
    if (nav) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 60) {
                nav.classList.add("scrolled");
            } else {
                nav.classList.remove("scrolled");
            }
        }, { passive: true });
    }

    /* =====================================================
       3. Mobile Menu Toggle
       ===================================================== */
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu    = document.getElementById("mobile-menu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.contains("open");
            mobileMenu.classList.toggle("open", !isOpen);

            // アイコン切替
            const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
            if (icon) icon.textContent = isOpen ? "menu" : "close";
        });

        // メニュー外クリックで閉じる
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target)) {
                mobileMenu.classList.remove("open");
                const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
                if (icon) icon.textContent = "menu";
            }
        });
    }

    /* =====================================================
       4. Language Toggle（JP / EN 表示切替）
       ===================================================== */

    // 共通テキストの翻訳辞書
    const JP_TO_EN = {
        'ホーム':               'Home',
        '私たちの想い':         'Our Story',
        '活動内容':             'Activities',
        '支援と参加':           'Support & Join',
        'お問合せ':             'Contact',
        '参加する':             'Join Us',
        '活動内容一覧に戻る':   '← Back to Activities',
        'プレスキット':         'Press Kit',
        'プライバシーポリシー': 'Privacy Policy',
        'お問い合わせ':         'Contact',
        'メールアドレス':       'Email Address',
    };

    // ページロード時に共通ナビ・フッターリンクへ翻訳データをセット
    function tagCommonElements() {
        // ナビリンク（desktop + mobile）
        document.querySelectorAll('.nav-link, #mobile-menu a').forEach(el => {
            const text = el.textContent.trim();
            if (JP_TO_EN[text] && !el.dataset.en) {
                el.dataset.jp = text;
                el.dataset.en = JP_TO_EN[text];
            }
        });
        // 「参加する」ボタン（ナビ内）
        document.querySelectorAll('nav a[href="support.html"]').forEach(el => {
            const text = el.textContent.trim();
            if (text === '参加する') {
                el.dataset.jp = '参加する';
                el.dataset.en = 'Join Us';
            }
        });
        // フッターナビリンク
        document.querySelectorAll('footer a').forEach(el => {
            const text = el.textContent.trim();
            if (JP_TO_EN[text] && !el.dataset.en) {
                el.dataset.jp = text;
                el.dataset.en = JP_TO_EN[text];
            }
        });
        // 戻るリンク（サブページ）
        document.querySelectorAll('a').forEach(el => {
            const text = el.textContent.trim();
            if (text === '活動内容一覧に戻る') {
                el.dataset.jp = text;
                el.dataset.en = '← Back to Activities';
            }
        });
        // フッター入力プレースホルダー（メールアドレス）
        document.querySelectorAll('footer input[type="email"]').forEach(el => {
            if (el.placeholder === 'メールアドレス') {
                el.dataset.placeholderJp = 'メールアドレス';
                el.dataset.placeholderEn = 'Email Address';
            }
        });
    }

    tagCommonElements();

    // 全ての [data-en] 要素について JP テキストを保存
    function cacheJpText() {
        document.querySelectorAll('[data-en]').forEach(el => {
            if (!el.dataset.jp) {
                el.dataset.jp = el.textContent.trim();
            }
        });
    }
    cacheJpText();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
        let isJP = true;
        langBtn.addEventListener("click", () => {
            isJP = !isJP;
            const span = langBtn.querySelector(".lang-text");
            if (span) span.textContent = isJP ? "JP/EN" : "EN/JP";
            langBtn.classList.add("scale-95");
            setTimeout(() => langBtn.classList.remove("scale-95"), 150);

            // ① ブロック切替（lang-jp / lang-en クラス）
            document.querySelectorAll(".lang-jp").forEach(el => el.classList.toggle("hidden", !isJP));
            document.querySelectorAll(".lang-en").forEach(el => el.classList.toggle("hidden", isJP));

            // ② data-en 属性のあるインライン要素を切替
            document.querySelectorAll('[data-en][data-jp]').forEach(el => {
                el.textContent = isJP ? el.dataset.jp : el.dataset.en;
            });

            // ③ プレースホルダーの切替
            document.querySelectorAll('[data-placeholder-jp][data-placeholder-en]').forEach(el => {
                el.placeholder = isJP ? el.dataset.placeholderJp : el.dataset.placeholderEn;
            });
        });
    }

    /* =====================================================
       5. Donation Amount Button Selection
       ===================================================== */
    const amountBtns = document.querySelectorAll(".amount-btn");
    amountBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            amountBtns.forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");

            // カスタム金額フィールドに値をセット
            const customInput = document.getElementById("custom-amount");
            if (customInput) {
                customInput.value = btn.dataset.amount || "";
            }
        });
    });

    /* =====================================================
       6. Contact Form — Client-side Validation
       ===================================================== */
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name    = contactForm.querySelector('[name="name"]');
            const email   = contactForm.querySelector('[name="email"]');
            const message = contactForm.querySelector('[name="message"]');
            const privacy = contactForm.querySelector('[name="privacy"]');

            let valid = true;

            [name, email, message].forEach((field) => {
                if (field && !field.value.trim()) {
                    field.classList.add("border-error");
                    valid = false;
                } else if (field) {
                    field.classList.remove("border-error");
                }
            });

            if (privacy && !privacy.checked) {
                privacy.parentElement.classList.add("text-error");
                valid = false;
            }

            if (valid) {
                // 送信成功メッセージ（実装時はここにAPI呼び出しを追加）
                const successMsg = document.getElementById("form-success");
                if (successMsg) {
                    successMsg.classList.remove("hidden");
                    contactForm.classList.add("opacity-50", "pointer-events-none");
                }
            }
        });
    }

    /* =====================================================
       7. Scroll-Reveal Animation（スクロール表示アニメーション）
       ===================================================== */
    const revealEls = document.querySelectorAll(".scroll-reveal");
    if (revealEls.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
        );
        revealEls.forEach((el) => observer.observe(el));
    }

    /* =====================================================
       8. Smooth Scroll for Anchor Links
       ===================================================== */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

});