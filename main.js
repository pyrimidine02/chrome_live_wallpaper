            /**
             * All icons underneath are from the Font Awesome Free 6.6.0 by @fontawesome
             * - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024
             * Fonticons, Inc.
             */
            const linkProviders = [
                {
                    id: 'link',
                    name: 'Direct Link',
                    match: (search) =>
                        search.startsWith('//') ||
                        (/[^\s][\.][^\s]/.test(search) && !search.includes(' ')),
                    link: (search) => {
                        if (search.startsWith('//'))
                            return `http:${search}`

                        if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(search))
                            return search

                        return `https://${search}`
                    },
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" class="icon"><path d="M0 256C0 209.4 12.5 165.6 34.3 127.1L144.1 318.3C166 357.5 207.9 384 256 384C270.3 384 283.1 381.7 296.8 377.4L220.5 509.6C95.9 492.3 0 385.3 0 256zM365.1 321.6C377.4 302.4 384 279.1 384 256C384 217.8 367.2 183.5 340.7 160H493.4C505.4 189.6 512 222.1 512 256C512 397.4 397.4 511.1 256 512L365.1 321.6zM477.8 128H256C193.1 128 142.3 172.1 130.5 230.7L54.2 98.5C101 38.5 174 0 256 0C350.8 0 433.5 51.5 477.8 128V128zM168 256C168 207.4 207.4 168 256 168C304.6 168 344 207.4 344 256C344 304.6 304.6 344 256 344C207.4 344 168 304.6 168 256z"/></svg>`
                },
                {
                    id: 'github',
                    name: 'GitHub',
                    match: (search) => search.startsWith('gh '),
                    link: (search) => `https://github.com/${encodeURIComponent(search.slice(3))}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" fill="currentColor" class="icon"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>`
                },
                {
                    id: 'localhost',
                    name: 'Localhost',
                    match: (search) => search.startsWith(':'),
                    link: (search) => `http://localhost${search}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor" class="icon"><path d="M256 64l128 0 0 64-128 0 0-64zM240 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 0 32L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0 0 32-48 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l160 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-48 0 0-32 256 0 0 32-48 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l160 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-48 0 0-32 96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-256 0 0-32 48 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48L240 0zM96 448l0-64 128 0 0 64L96 448zm320-64l128 0 0 64-128 0 0-64z"/></svg>`
                },
                {
                    id: 'youtube',
                    name: 'YouTube',
                    match: (search) => search.startsWith('yt '),
                    link: (search) =>
                        `https://www.youtube.com/results?search_query=${encodeURIComponent(search.slice(3))}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" class="icon"><path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z"/></svg>`
                },
                {
                    id: 'pin',
                    name: 'Pinned',
                    match: (search) =>
                        Number.isInteger(+search) &&
                        +search > 0 &&
                        !!getPinnedSiteLink(+search),
                    link: (search) => {
                        const link = getPinnedSiteLink(+search)
                        return link ? link.href : `https://www.google.com/search?q=${encodeURIComponent(search)}`
                    },
                    icon: (search) => {
                        const link = getPinnedSiteLink(+search)
                        return link ? link.innerHTML : ''
                    }
                },
                {
                    id: 'ask',
                    name: 'Perplexity',
                    match: (search) => search.startsWith('ask '),
                    link: (search) =>
                        `https://www.perplexity.ai/search/new?q=${encodeURIComponent(search.slice(4))}`,
                    icon: () =>
                        `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.548 0.496494V7.17096H21.1517V16.6925H18.548V23.403L12.4659 17.3842V23.5035H11.5072V17.412L5.45256 23.4029V16.6925H2.84829V7.17096H5.45192V0.496579L11.5072 6.48812V0.757988H12.4659V6.51523L18.548 0.496494ZM10.8422 7.17096L6.41055 2.78597V7.17096H10.8422ZM5.45192 8.1187H3.80691V15.7448H5.45204L5.45261 13.4535L10.8423 8.11996H5.45192V8.1187ZM6.41118 13.8458V21.1135L11.5072 16.0711V8.80344L6.41118 13.8458ZM12.4799 8.79016V16.0572L17.5894 21.1134L17.5894 13.8458L12.4799 8.79016ZM18.548 15.7448V13.4535L13.1583 8.11996H18.548V8.1187H20.193V15.7448H18.548ZM17.5894 7.17096V2.78605L13.1583 7.17096H17.5894Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18.7392 0.0383058C18.9241 0.115455 19.0445 0.29616 19.0445 0.496494V6.67448H21.1517C21.4259 6.67448 21.6482 6.89677 21.6482 7.17096V16.6925C21.6482 16.9667 21.4259 17.189 21.1517 17.189H19.0445V23.403C19.0445 23.6033 18.9241 23.784 18.7392 23.8612C18.5544 23.9383 18.3412 23.8968 18.1988 23.7559L12.9624 18.574V23.5035C12.9624 23.7777 12.7401 24 12.4659 24H11.5072C11.233 24 11.0108 23.7777 11.0108 23.5035V18.6017L5.80176 23.7558C5.65936 23.8967 5.44623 23.9382 5.26135 23.8611C5.07647 23.7839 4.95608 23.6032 4.95608 23.4029V17.189H2.84829C2.57409 17.189 2.35181 16.9667 2.35181 16.6925V7.17096C2.35181 6.89677 2.57409 6.67448 2.84829 6.67448H4.95544V0.496579C4.95544 0.29625 5.07583 0.115548 5.26071 0.0383961C5.44559 -0.0387562 5.65872 0.00275895 5.80112 0.143661L11.0108 5.29843V0.757988C11.0108 0.48379 11.233 0.261508 11.5072 0.261508H12.4659C12.7401 0.261508 12.9624 0.48379 12.9624 0.757988V5.32545L18.1988 0.143594C18.3412 0.00268122 18.5544 -0.0388435 18.7392 0.0383058ZM17.4067 2.3244C17.5247 2.27772 17.6588 2.27704 17.7806 2.32786C17.907 2.38062 18.0033 2.48181 18.0516 2.60459V1.68627L17.4067 2.3244ZM18.0687 7.30086C18.0298 7.44488 17.9277 7.56294 17.794 7.62348H18.3435C18.2098 7.56294 18.1077 7.44488 18.0687 7.30086ZM18.5837 8.61518C18.572 8.61601 18.5601 8.61644 18.548 8.61644H14.3658L18.8973 13.1006C18.9915 13.1939 19.0445 13.3209 19.0445 13.4535V15.2483H19.6966V8.61518H18.5837ZM20.4004 7.66744C20.5163 7.72081 20.6082 7.81757 20.6552 7.93691V7.66744H20.4004ZM20.6552 15.9265C20.6082 16.0459 20.5163 16.1426 20.4004 16.196H20.6552V15.9265ZM18.3995 16.2186C18.256 16.1737 18.1405 16.0654 18.0859 15.9265L18.0859 16.5107C18.1406 16.3719 18.256 16.2636 18.3995 16.2186ZM18.0516 21.2949C18.0033 21.4177 17.907 21.5189 17.7806 21.5716C17.6588 21.6224 17.5247 21.6218 17.4067 21.5751L18.0516 22.2132V21.2949ZM12.6486 16.9226L12.1307 16.4101C12.0621 16.3423 12.0154 16.2565 11.995 16.1638C11.9764 16.2618 11.9284 16.3528 11.8564 16.424L11.3246 16.9503C11.4426 16.9037 11.5767 16.903 11.6985 16.9538C11.838 17.012 11.9408 17.1293 11.9828 17.2694C12.019 17.1171 12.126 16.9881 12.2747 16.9261C12.3965 16.8752 12.5306 16.8759 12.6486 16.9226ZM6.59386 21.5752C6.47584 21.6218 6.34178 21.6225 6.21998 21.5717C6.09355 21.5189 5.99727 21.4177 5.94904 21.295V22.2132L6.59386 21.5752ZM5.9147 16.5107V15.9252C5.86029 16.0646 5.74467 16.1734 5.60087 16.2186C5.74445 16.2634 5.86 16.3718 5.9147 16.5107ZM3.59959 16.196C3.48362 16.1426 3.39175 16.0459 3.34477 15.9265V16.196H3.59959ZM3.34477 7.93691C3.39175 7.81757 3.48362 7.72081 3.59959 7.66744H3.34477V7.93691ZM5.41621 8.61518C5.42801 8.61601 5.43991 8.61644 5.45192 8.61644H9.63476L5.10339 13.1006C5.00918 13.1938 4.95616 13.3208 4.95613 13.4533L4.95568 15.2483H4.30339V8.61518H5.41621ZM5.65648 7.62348C5.79019 7.56294 5.8923 7.44488 5.93123 7.30086C5.97017 7.44488 6.07228 7.56294 6.20599 7.62348H5.65648ZM10.9884 7.64545C11.1279 7.6884 11.2441 7.79162 11.3015 7.93117C11.3605 8.07458 11.3482 8.23449 11.2741 8.36509C11.4033 8.2964 11.5589 8.28702 11.6985 8.34525C11.8499 8.40844 11.958 8.5411 11.9922 8.69711C12.0231 8.53537 12.133 8.39695 12.2887 8.33197C12.4314 8.27243 12.5909 8.28357 12.7218 8.35654C12.6519 8.22754 12.6414 8.07146 12.6991 7.93117C12.7565 7.79164 12.8727 7.68842 13.0121 7.64546C12.8727 7.60251 12.7565 7.49929 12.6991 7.35976C12.6428 7.22278 12.6514 7.07076 12.7169 6.94359C12.5844 7.02125 12.4207 7.03436 12.2747 6.97342C12.1261 6.91143 12.0192 6.78259 11.9829 6.63042C11.9409 6.77068 11.8381 6.88803 11.6985 6.94631C11.559 7.00448 11.4036 6.99519 11.2745 6.92668C11.3482 7.05712 11.3602 7.21664 11.3014 7.35974C11.2441 7.49927 11.1278 7.60248 10.9884 7.64545ZM6.59322 2.3243L5.9484 1.68627V2.6045C5.99663 2.48173 6.09291 2.38054 6.21934 2.32778C6.34114 2.27695 6.4752 2.27763 6.59322 2.3243ZM18.049 13.6582C18.0499 13.6603 18.0507 13.6624 18.0516 13.6645V13.6607L18.049 13.6582ZM5.9515 13.6582L5.94903 13.6607L5.94903 13.6644C5.94984 13.6623 5.95067 13.6603 5.9515 13.6582ZM6.90703 3.97566V6.67448H9.63458L6.90703 3.97566ZM14.3658 6.67448H17.0929V3.97583L14.3658 6.67448ZM12.9764 9.97985V15.8501L17.0929 19.9236L17.0929 14.053L12.9764 9.97985ZM6.90766 14.053V19.9238L11.0108 15.8639V9.99313L6.90766 14.053Z"/></svg>`
                },
                {
                    id: 'chatgpt',
                    name: 'ChatGPT',
                    match: (search) => search.startsWith('gpt '),
                    link: (search) =>
                        `https://chat.openai.com/?q=${encodeURIComponent(search.slice(4))}`,
                    icon: () =>
                        `<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="m297.06 130.97c7.26-21.79 4.76-45.66-6.85-65.48-17.46-30.4-52.56-46.04-86.84-38.68-15.25-17.18-37.16-26.95-60.13-26.81-35.04-.08-66.13 22.48-76.91 55.82-22.51 4.61-41.94 18.7-53.31 38.67-17.59 30.32-13.58 68.54 9.92 94.54-7.26 21.79-4.76 45.66 6.85 65.48 17.46 30.4 52.56 46.04 86.84 38.68 15.24 17.18 37.16 26.95 60.13 26.8 35.06.09 66.16-22.49 76.94-55.86 22.51-4.61 41.94-18.7 53.31-38.67 17.57-30.32 13.55-68.51-9.94-94.51zm-120.28 168.11c-14.03.02-27.62-4.89-38.39-13.88.49-.26 1.34-.73 1.89-1.07l63.72-36.8c3.26-1.85 5.26-5.32 5.24-9.07v-89.83l26.93 15.55c.29.14.48.42.52.74v74.39c-.04 33.08-26.83 59.9-59.91 59.97zm-128.84-55.03c-7.03-12.14-9.56-26.37-7.15-40.18.47.28 1.3.79 1.89 1.13l63.72 36.8c3.23 1.89 7.23 1.89 10.47 0l77.79-44.92v31.1c.02.32-.13.63-.38.83l-64.41 37.19c-28.69 16.52-65.33 6.7-81.92-21.95zm-16.77-139.09c7-12.16 18.05-21.46 31.21-26.29 0 .55-.03 1.52-.03 2.2v73.61c-.02 3.74 1.98 7.21 5.23 9.06l77.79 44.91-26.93 15.55c-.27.18-.61.21-.91.08l-64.42-37.22c-28.63-16.58-38.45-53.21-21.95-81.89zm221.26 51.49-77.79-44.92 26.93-15.54c.27-.18.61-.21.91-.08l64.42 37.19c28.68 16.57 38.51 53.26 21.94 81.94-7.01 12.14-18.05 21.44-31.2 26.28v-75.81c.03-3.74-1.96-7.2-5.2-9.06zm26.8-40.34c-.47-.29-1.3-.79-1.89-1.13l-63.72-36.8c-3.23-1.89-7.23-1.89-10.47 0l-77.79 44.92v-31.1c-.02-.32.13-.63.38-.83l64.41-37.16c28.69-16.55 65.37-6.7 81.91 22 6.99 12.12 9.52 26.31 7.15 40.1zm-168.51 55.43-26.94-15.55c-.29-.14-.48-.42-.52-.74v-74.39c.02-33.12 26.89-59.96 60.01-59.94 14.01 0 27.57 4.92 38.34 13.88-.49.26-1.33.73-1.89 1.07l-63.72 36.8c-3.26 1.85-5.26 5.31-5.24 9.06l-.04 89.79zm14.63-31.54 34.65-20.01 34.65 20v40.01l-34.65 20-34.65-20z"/></svg>`
                },
                {
                    id: 'claude',
                    name: 'Claude',
                    match: (search) => search.startsWith('cl '),
                    link: (search) =>
                        `https://claude.ai/new?q=${encodeURIComponent(search.slice(3))}`,
                    icon: () =>
                        `<svg width="25" height="24" viewBox="0 0 25 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.75923 15.9601L9.47889 13.3119L9.55826 13.0819L9.47889 12.954H9.2489L8.46013 12.9054L5.76341 12.8325L3.42463 12.7353L1.15874 12.6138L0.588624 12.4924L0.0541382 11.7878L0.109207 11.4364L0.588624 11.1141L1.27536 11.174L2.79297 11.2776L5.0702 11.4347L6.72224 11.5319L9.16954 11.7862H9.55826L9.61332 11.6291L9.48051 11.5319L9.37686 11.4347L7.02026 9.83776L4.46931 8.15009L3.1331 7.1783L2.41073 6.68592L2.04631 6.22432L1.8892 5.2169L2.54516 4.49453L3.42625 4.55446L3.65138 4.61439L4.54381 5.30112L6.45014 6.77662L8.93955 8.61007L9.30397 8.91294L9.44974 8.80929L9.46756 8.7364L9.30397 8.46268L7.94994 6.01539L6.50521 3.52598L5.86221 2.49426L5.69215 1.87556C5.63222 1.62127 5.58849 1.40748 5.58849 1.14671L6.33515 0.132813L6.74816 0L7.74425 0.132813L8.16374 0.497234L8.78244 1.91281L9.78501 4.14145L11.3399 7.17182L11.795 8.07072L12.0379 8.90323L12.1286 9.15751H12.2857V9.01175L12.4137 7.30463L12.6502 5.2088L12.8802 2.51208L12.9595 1.75246L13.3353 0.842219L14.0819 0.349845L14.665 0.628426L15.1444 1.31516L15.078 1.75894L14.793 3.61182L14.2342 6.51424L13.8698 8.45782H14.0819L14.3249 8.21487L15.308 6.90944L16.9601 4.84438L17.6889 4.02484L18.5392 3.11945L19.085 2.68862H20.1168L20.8764 3.81752L20.5363 4.98367L19.4738 6.33122L18.5927 7.47308L17.3293 9.17371L16.5406 10.5342L16.6135 10.6427L16.8013 10.6249L19.6552 10.0175L21.1971 9.73897L23.037 9.42313L23.8695 9.81185L23.9602 10.207L23.633 11.0153L21.6652 11.5011L19.3571 11.9628L15.9202 12.7758L15.8781 12.8066L15.9267 12.8665L17.4751 13.0123L18.1376 13.0479H19.7588L22.7779 13.273L23.5666 13.7946L24.0396 14.4327L23.9602 14.9186L22.7455 15.5373L21.1064 15.1486L17.2808 14.2384L15.9688 13.9112H15.7874V14.0197L16.8807 15.0887L18.8842 16.8978L21.3931 19.2301L21.521 19.8067L21.1987 20.2618L20.8586 20.2133L18.6542 18.5547L17.8039 17.8081L15.8781 16.1868H15.7502V16.3569L16.194 17.0063L18.5376 20.5291L18.6591 21.6094L18.489 21.9609L17.8816 22.173L17.2144 22.0516L15.8425 20.1258L14.4269 17.9571L13.2851 16.0135L13.1458 16.0929L12.472 23.3505L12.1562 23.7214L11.4273 24L10.82 23.5384L10.4977 22.7917L10.82 21.3162L11.2087 19.3905L11.5245 17.8599L11.8096 15.9584L11.9796 15.3268L11.9683 15.2847L11.829 15.3025L10.3956 17.2703L8.21556 20.2165L6.49063 22.0629L6.07762 22.2265L5.36174 21.8556L5.42814 21.1931L5.8282 20.6036L8.21556 17.5667L9.65544 15.6847L10.5851 14.5979L10.5786 14.4408H10.5236L4.18263 18.558L3.05373 18.7037L2.56784 18.2486L2.62776 17.502L2.85776 17.259L4.76409 15.9471L4.75761 15.9536L4.75923 15.9601Z"/></svg>`
                },
                {
                    id: 'stackoverflow',
                    name: 'Stack Overflow',
                    match: (search) => search.startsWith('so '),
                    link: (search) =>
                        `https://stackoverflow.com/search?q=${encodeURIComponent(search.slice(3))}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor" class="icon"><path d="M290.7 311L95 269.7 86.8 309l195.7 41zm51-87L188.2 95.7l-25.5 30.8 153.5 128.3zm-31.2 39.7L129.2 179l-16.6 36.5L293.9 300zM262 32l-32 24 119.3 160.3 32-24zm20.5 328h-200v39.7h200zm39.7 80H42.7V320h-40v160h359.5V320h-40z"/></svg>`
                },
                {
                    id: 'npm',
                    name: 'npm',
                    match: (search) => search.startsWith('npm '),
                    link: (search) =>
                        `https://www.npmjs.com/search?q=${encodeURIComponent(search.slice(4))}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" class="icon"><path d="M288 288h-32v-64h32v64zm288-128v192H288v32H160v-32H0V160h576zm-416 32H32v128h64v-96h32v96h32V192zm160 0H192v160h64v-32h64V192zm224 0H352v128h64v-96h32v96h32v-96h32v96h32V192z"/></svg>`
                },
                {
                    id: 'mdn',
                    name: 'MDN',
                    match: (search) => search.startsWith('mdn '),
                    link: (search) =>
                        `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(search.slice(4))}`,
                    icon: () =>
                        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" class="icon"><path d="M470.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 256 265.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160zm-352 160l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L210.7 256 73.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0z"/></svg>`
                }
            ]

            const id = (id) => document.getElementById(id)

            const pinnedSitesStorageKey = 'pin:sites'
            const backgroundVideoStorageKey = 'bg:src'
            const backgroundShadeStorageKey = 'bg:shade'
            const quickNoteStorageKey = 'quick:note'
            const quickTasksStorageKey = 'quick:tasks'
            const tabIconStorageKey = 'tab:icon'
            const weatherLocationStorageKey = 'weather:location'
            const profileNameStorageKey = 'profile:name'
            const searchEngineStorageKey = 'search:engine'

            const backgroundPlaylistStorageKey = 'bg:playlist'
            const hiddenPresetsStorageKey = 'bg:hidden-presets'
            const tasksCollapsedStorageKey = 'tasks:collapsed'
            const noteCollapsedStorageKey = 'note:collapsed'
            const settingsTabStorageKey = 'settings:tab'

            const appStorageKeys = [
                pinnedSitesStorageKey,
                backgroundVideoStorageKey,
                backgroundShadeStorageKey,
                quickNoteStorageKey,
                quickTasksStorageKey,
                tabIconStorageKey,
                weatherLocationStorageKey,
                profileNameStorageKey,
                searchEngineStorageKey,
                backgroundPlaylistStorageKey,
                hiddenPresetsStorageKey,
                tasksCollapsedStorageKey,
                noteCollapsedStorageKey,
                settingsTabStorageKey
            ]

            const getHiddenPresets = () => {
                try {
                    const raw = localStorage.getItem(hiddenPresetsStorageKey)
                    if (!raw) return []
                    const parsed = JSON.parse(raw)
                    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === 'string') : []
                } catch { return [] }
            }

            const setHiddenPresets = (list) => {
                localStorage.setItem(hiddenPresetsStorageKey, JSON.stringify(list))
            }

            const hidePreset = (src) => {
                const hidden = getHiddenPresets()
                if (!hidden.includes(src)) {
                    hidden.push(src)
                    setHiddenPresets(hidden)
                }
            }

            const restoreHiddenPresets = () => {
                localStorage.removeItem(hiddenPresetsStorageKey)
            }

            const searchEngines = {
                google: {
                    name: 'Google',
                    search: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
                    suggest: (q) => `https://www.google.com/complete/search?client=chrome&q=${encodeURIComponent(q)}`,
                    parseSuggest: (json) => Array.isArray(json) && Array.isArray(json[1])
                        ? json[1].filter((s) => typeof s === 'string')
                        : []
                },
                naver: {
                    name: 'Naver',
                    search: (q) => `https://search.naver.com/search.naver?query=${encodeURIComponent(q)}`,
                    suggest: null,
                    parseSuggest: null
                }
            }

            const getSearchEngine = () => {
                const saved = localStorage.getItem(searchEngineStorageKey)
                return (saved && searchEngines[saved]) ? saved : 'google'
            }

            const composeSearchUrl = (q) => searchEngines[getSearchEngine()].search(q)

            const defaultBackgroundVideo = './wallpapers/ba_pv5.mp4'
            const defaultTabIconValue = 'CM'
            const defaultWeatherLocation = {
                latitude: 37.5665,
                longitude: 126.978
            }

            const defaultPinnedSites = [
                { title: 'Facebook', url: 'https://facebook.com/' },
                { title: 'X', url: 'https://x.com/' },
                { title: 'GitHub', url: 'https://github.com/' }
            ]

            const backgroundVideoPresets = [
                { title: 'BA PV 5', src: './wallpapers/ba_pv5.mp4' },
                { title: 'BA PV 1', src: './wallpapers/ba_pv1.mp4' },
                { title: 'BA PV 1 2K', src: './wallpapers/ba_pv1_2k.mp4' }
            ]

            const addPinnedSiteIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
            `

            const removePinnedSiteIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `

            const editPinnedSiteIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
            `

            const genericPinnedSiteIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15"></path>
                </svg>
            `

            const videoToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                    <polygon points="10 9 15 12 10 15 10 9"></polygon>
                </svg>
            `

            const noteToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="8" y1="13" x2="16" y2="13"></line>
                    <line x1="8" y1="17" x2="14" y2="17"></line>
                </svg>
            `

            const iconToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="4"></rect>
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M12 4v3"></path>
                    <path d="M12 17v3"></path>
                    <path d="M4 12h3"></path>
                    <path d="M17 12h3"></path>
                </svg>
            `

            const settingsToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
            `

            const applyToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            `

            const resetToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="1 4 1 10 7 10"></polyline>
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                </svg>
            `

            const pauseToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="7" y="5" width="4" height="14" rx="1"></rect>
                    <rect x="13" y="5" width="4" height="14" rx="1"></rect>
                </svg>
            `

            const playToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="8 5 19 12 8 19 8 5"></polygon>
                </svg>
            `

            const shadeToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 3a9 9 0 0 0 0 18z"></path>
                </svg>
            `

            const exportToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
            `

            const importToolIcon = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
            `

            const normalizeSiteUrl = (url) => {
                const value = `${url ?? ''}`.trim()
                if (!value) return ''

                let withProtocol = value
                if (!/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(value))
                    withProtocol = value.startsWith('//')
                        ? `https:${value}`
                        : `https://${value}`

                try {
                    return new URL(withProtocol).href
                } catch {
                    return ''
                }
            }

            const getSiteTitle = (url) => {
                try {
                    return new URL(url).hostname.replace(/^www\./, '')
                } catch {
                    return url
                }
            }

            const cleanPinnedSites = (sites) =>
                sites
                    .map((site) => {
                        const url = normalizeSiteUrl(
                            typeof site === 'string' ? site : site?.url
                        )
                        if (!url) return null

                        const title =
                            typeof site?.title === 'string' && site.title.trim()
                                ? site.title.trim()
                                : getSiteTitle(url)

                        return { title, url }
                    })
                    .filter(Boolean)

            const getPinnedSites = () => {
                const saved = localStorage.getItem(pinnedSitesStorageKey)
                if (saved == null) return defaultPinnedSites

                try {
                    const parsed = JSON.parse(saved)
                    return Array.isArray(parsed) ? cleanPinnedSites(parsed) : []
                } catch {
                    return defaultPinnedSites
                }
            }

            const setPinnedSites = (sites) => {
                localStorage.setItem(
                    pinnedSitesStorageKey,
                    JSON.stringify(cleanPinnedSites(sites))
                )
            }

            const getFaviconUrl = (url) =>
                `https://www.google.com/s2/favicons?sz=64&domain_url=${encodeURIComponent(
                    url
                )}`

            const createSvgIcon = (svg) =>
                new DOMParser().parseFromString(svg, 'image/svg+xml')
                    .documentElement

            const escapeSvgText = (text) =>
                text.replace(
                    /[&<>"']/g,
                    (char) =>
                        ({
                            '&': '&amp;',
                            '<': '&lt;',
                            '>': '&gt;',
                            '"': '&quot;',
                            "'": '&apos;'
                        })[char]
                )

            const isImagePath = (value) =>
                /^(data:image\/|https?:\/\/|\.{0,2}\/|\/|[a-zA-Z]:[\\/])/.test(
                    value
                ) ||
                /\.(avif|gif|ico|jpe?g|png|svg|webp)$/i.test(value)

            const normalizeAssetSource = (source) => {
                const value = `${source ?? ''}`.trim()
                if (!value) return ''

                if (/^[a-zA-Z]:[\\/]/.test(value))
                    return `file:///${value.replace(/\\/g, '/')}`

                if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(value)) return value
                if (value.startsWith('//')) return `https:${value}`
                if (value.startsWith('./') || value.startsWith('../')) return value
                if (value.startsWith('/')) return value

                return `./${value}`
            }

            const createTabIconDataUrl = (value) => {
                const labelChars = Array.from(
                    `${value || defaultTabIconValue}`.trim()
                ).slice(0, 3)
                const label = labelChars.join('')
                const fontSize =
                    labelChars.length === 1 ? 64 : labelChars.length === 2 ? 42 : 34
                const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#0f1115"/><text x="50" y="62" text-anchor="middle" font-size="${fontSize}" font-family="Arial, sans-serif" font-weight="700" fill="white">${escapeSvgText(label)}</text></svg>`

                return `data:image/svg+xml,${encodeURIComponent(svg)}`
            }

            const getTabIconValue = () =>
                localStorage.getItem(tabIconStorageKey) || defaultTabIconValue

            const getTabIconHref = (value = getTabIconValue()) =>
                isImagePath(value)
                    ? normalizeAssetSource(value)
                    : createTabIconDataUrl(value)

            const getFaviconLinks = () => {
                const existing = [
                    ...document.querySelectorAll('link[rel="icon"]')
                ]
                if (existing.length) return existing

                const link = document.createElement('link')
                link.rel = 'icon'
                document.head.appendChild(link)
                return [link]
            }

            const renderTabIconPreview = (href = getTabIconHref()) => {
                const preview = id('tab-icon-preview')
                if (!preview) return

                preview.replaceChildren()

                const image = document.createElement('img')
                image.src = href
                image.alt = ''
                preview.appendChild(image)
            }

            const applyTabIcon = (value = getTabIconValue()) => {
                const nextValue = `${value || defaultTabIconValue}`.trim()
                const href = getTabIconHref(nextValue)

                getFaviconLinks().forEach((link) => {
                    link.href = href
                })
                localStorage.setItem(tabIconStorageKey, nextValue)
                renderTabIconPreview(href)

                return nextValue
            }

            const resetTabIcon = () => {
                localStorage.removeItem(tabIconStorageKey)
                id('tab-icon-value').value = defaultTabIconValue
                applyTabIcon(defaultTabIconValue)
            }

            const getPinnedSiteLink = (index) =>
                id('pin')?.querySelectorAll('[data-pin-link]')?.[index - 1] ??
                null

            const getPinnedSiteLabel = (link) => {
                if (!link) return ''

                const title = link.title.replace(/^\d+\.\s*/, '')
                if (title) return title

                let label = link.href.split('://')[1] ?? link.href
                if (label.endsWith('/')) label = label.slice(0, -1)
                return label
            }

            const addPinnedSite = () => {
                const input = prompt('Site URL')
                if (input === null) return
                const url = normalizeSiteUrl(input)
                if (!url) return

                const fallbackTitle = getSiteTitle(url)
                const titleInput = prompt('Site name', fallbackTitle)
                if (titleInput === null) return
                const title = titleInput.trim() || fallbackTitle
                const sites = getPinnedSites()

                if (sites.some((site) => site.url === url)) {
                    alert('This site is already pinned.')
                    return
                }

                setPinnedSites([...sites, { title, url }])
                renderPinnedSites()
            }

            const removePinnedSite = (index) => {
                setPinnedSites(
                    getPinnedSites().filter(
                        (_, siteIndex) => siteIndex !== index
                    )
                )
                renderPinnedSites()
            }

            const editPinnedSite = (index) => {
                const sites = getPinnedSites()
                const site = sites[index]
                if (!site) return

                const newUrlInput = prompt('Site URL', site.url)
                if (newUrlInput === null) return
                const newUrl = normalizeSiteUrl(newUrlInput)
                if (!newUrl) return

                const fallbackTitle = getSiteTitle(newUrl)
                const newTitleInput = prompt('Site name', site.title)
                if (newTitleInput === null) return
                const newTitle = newTitleInput.trim() || fallbackTitle

                sites[index] = { title: newTitle, url: newUrl }
                setPinnedSites(sites)
                renderPinnedSites()
            }

            // --- Long-press action visibility ---
            // Tracks the currently "active" pin-item or task-item that has buttons shown
            let activeLongPressItem = null
            let activeLongPressAutoHideTimer = null

            const clearLongPressItem = () => {
                if (activeLongPressItem) {
                    activeLongPressItem.classList.remove('pin-actions-visible', 'task-actions-visible')
                    activeLongPressItem = null
                }
                clearTimeout(activeLongPressAutoHideTimer)
                activeLongPressAutoHideTimer = null
            }

            const showActionsOnItem = (item, className) => {
                if (activeLongPressItem && activeLongPressItem !== item) {
                    clearLongPressItem()
                }
                activeLongPressItem = item
                item.classList.add(className)
                clearTimeout(activeLongPressAutoHideTimer)
                activeLongPressAutoHideTimer = setTimeout(clearLongPressItem, 4000)
            }

            // Cancel long-press on window blur or page hidden
            window.addEventListener('blur', () => { clearLongPressItem() })
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') clearLongPressItem()
            })

            // Global click to dismiss or reset timer — capture phase so it runs before stopPropagation
            document.addEventListener('click', (e) => {
                if (!activeLongPressItem) return
                if (activeLongPressItem.contains(e.target)) {
                    // Interaction within the active item: reset the 4s auto-hide timer
                    clearTimeout(activeLongPressAutoHideTimer)
                    activeLongPressAutoHideTimer = setTimeout(clearLongPressItem, 4000)
                } else {
                    clearLongPressItem()
                }
            }, true)

            // --- Drag-and-drop for pinned sites (pure Pointer Events) ---
            let pinDragState = null

            const setupPinDragAndDrop = (item, index) => {
                item.dataset.pinIndex = index

                let pointerStartX = 0
                let pointerStartY = 0
                let dragActive = false
                let longPressTimer = null
                let longPressFired = false
                let suppressClick = false
                let ghost = null
                let ghostOffsetX = 0
                let ghostOffsetY = 0

                const cancelLongPress = () => {
                    if (longPressTimer) {
                        clearTimeout(longPressTimer)
                        longPressTimer = null
                    }
                }

                const cleanup = () => {
                    if (ghost) { ghost.remove(); ghost = null }
                    item.classList.remove('pin-dragging')
                    document.querySelectorAll('.pin-drag-over').forEach((el) =>
                        el.classList.remove('pin-drag-over')
                    )
                    dragActive = false
                }

                item.addEventListener('pointerdown', (e) => {
                    if (e.button !== 0 && e.pointerType === 'mouse') return
                    if (e.target.closest('.pin-edit, .pin-remove')) return

                    pointerStartX = e.clientX
                    pointerStartY = e.clientY
                    dragActive = false
                    longPressFired = false
                    suppressClick = false

                    longPressTimer = setTimeout(() => {
                        if (!item.isConnected) return
                        if (dragActive) return
                        longPressFired = true
                        showActionsOnItem(item, 'pin-actions-visible')
                        navigator.vibrate?.(15)
                    }, 350)
                })

                item.addEventListener('pointermove', (e) => {
                    if (!longPressTimer && !dragActive) return

                    const dx = e.clientX - pointerStartX
                    const dy = e.clientY - pointerStartY
                    const dist = Math.sqrt(dx * dx + dy * dy)

                    if (!dragActive && dist > 12) {
                        cancelLongPress()
                        dragActive = true
                        suppressClick = true
                        pinDragState = { sourceIndex: index, type: 'pin' }
                        item.classList.add('pin-dragging')
                        try { item.setPointerCapture(e.pointerId) } catch {}
                        if (activeLongPressItem === item) clearLongPressItem()

                        const rect = item.getBoundingClientRect()
                        ghostOffsetX = e.clientX - rect.left
                        ghostOffsetY = e.clientY - rect.top
                        ghost = item.cloneNode(true)
                        ghost.classList.add('pin-ghost')
                        ghost.style.left = (e.clientX - ghostOffsetX) + 'px'
                        ghost.style.top = (e.clientY - ghostOffsetY) + 'px'
                        document.body.appendChild(ghost)
                    }

                    if (!dragActive) return

                    e.preventDefault()

                    if (ghost) {
                        ghost.style.left = (e.clientX - ghostOffsetX) + 'px'
                        ghost.style.top = (e.clientY - ghostOffsetY) + 'px'
                    }

                    const target = document.elementFromPoint(e.clientX, e.clientY)
                    const overItem = target?.closest('.pin-item[data-pin-index]')
                    const overAdd = target?.closest('.pin-add')
                    document.querySelectorAll('.pin-drag-over').forEach((el) =>
                        el.classList.remove('pin-drag-over')
                    )
                    if (overItem && overItem !== item) overItem.classList.add('pin-drag-over')
                    else if (overAdd) overAdd.classList.add('pin-drag-over')
                }, { passive: false })

                const finishDrag = (e) => {
                    cancelLongPress()
                    if (!dragActive) {
                        cleanup()
                        return
                    }

                    let dropIndex = -1
                    if (ghost) ghost.style.display = 'none'
                    const target = document.elementFromPoint(e.clientX, e.clientY)
                    const overItem = target?.closest('.pin-item[data-pin-index]')
                    const overAdd = target?.closest('.pin-add')

                    if (overItem && overItem !== item) {
                        dropIndex = +overItem.dataset.pinIndex
                    } else if (overAdd) {
                        dropIndex = getPinnedSites().length
                    }

                    cleanup()

                    if (dropIndex < 0) return
                    const fromIndex = index
                    if (fromIndex === dropIndex) return

                    const insertAt = fromIndex < dropIndex ? dropIndex - 1 : dropIndex
                    const sites = getPinnedSites()
                    const moved = sites.splice(fromIndex, 1)[0]
                    const clampedInsert = Math.max(0, Math.min(insertAt, sites.length))
                    sites.splice(clampedInsert, 0, moved)
                    setPinnedSites(sites)
                    pinDragState = null
                    renderPinnedSites()
                }

                item.addEventListener('pointerup', finishDrag)
                item.addEventListener('pointercancel', () => { cancelLongPress(); cleanup() })

                item.addEventListener('click', (e) => {
                    if (suppressClick) {
                        e.preventDefault()
                        e.stopPropagation()
                        suppressClick = false
                    }
                }, true)
            }

            const renderPinnedSites = () => {
                const pinBox = id('pin')
                const sites = getPinnedSites()

                // Clear any orphan drag/dragging classes defensively
                document.querySelectorAll('.pin-dragging, .pin-drag-over').forEach((el) =>
                    el.classList.remove('pin-dragging', 'pin-drag-over')
                )
                // Clear long-press state before DOM rebuild to avoid stale references
                clearLongPressItem()

                pinBox.replaceChildren()

                sites.forEach((site, index) => {
                    const item = document.createElement('div')
                    item.className = 'pin-item'

                    const link = document.createElement('a')
                    link.href = site.url
                    link.title = `${index + 1}. ${site.title}`
                    link.rel = 'noopener noreferrer'
                    link.dataset.pinLink = ''

                    const favicon = document.createElement('img')
                    favicon.className = 'pin-favicon'
                    favicon.src = getFaviconUrl(site.url)
                    favicon.alt = ''
                    favicon.referrerPolicy = 'no-referrer'
                    favicon.loading = 'lazy'
                    favicon.addEventListener(
                        'error',
                        () =>
                            favicon.replaceWith(
                                createSvgIcon(genericPinnedSiteIcon)
                            ),
                        { once: true }
                    )

                    const remove = document.createElement('button')
                    remove.type = 'button'
                    remove.className = 'pin-remove'
                    remove.title = `Remove ${site.title}`
                    remove.ariaLabel = `Remove ${site.title}`
                    remove.innerHTML = removePinnedSiteIcon
                    remove.addEventListener('click', (event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        removePinnedSite(index)
                    })

                    const edit = document.createElement('button')
                    edit.type = 'button'
                    edit.className = 'pin-edit'
                    edit.title = `Edit ${site.title}`
                    edit.ariaLabel = `Edit ${site.title}`
                    edit.innerHTML = editPinnedSiteIcon
                    edit.addEventListener('click', (event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        editPinnedSite(index)
                    })

                    // Keyboard reordering: Alt+Up / Alt+Down
                    link.addEventListener('keydown', (event) => {
                        if (!event.altKey) return
                        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
                        event.preventDefault()
                        const currentSites = getPinnedSites()
                        const dir = event.key === 'ArrowUp' ? -1 : 1
                        const newIndex = index + dir
                        if (newIndex < 0 || newIndex >= currentSites.length) return
                        const moved = currentSites.splice(index, 1)[0]
                        currentSites.splice(newIndex, 0, moved)
                        setPinnedSites(currentSites)
                        renderPinnedSites()
                        // Restore focus to the moved link
                        requestAnimationFrame(() => {
                            const links = pinBox.querySelectorAll('[data-pin-link]')
                            links[newIndex]?.focus()
                        })
                    })

                    link.appendChild(favicon)
                    item.append(edit, link, remove)
                    pinBox.appendChild(item)

                    setupPinDragAndDrop(item, index)
                })

                const add = document.createElement('button')
                add.type = 'button'
                add.className = 'pin-add'
                add.title = 'Add site'
                add.ariaLabel = 'Add site'
                add.innerHTML = addPinnedSiteIcon
                add.addEventListener('click', addPinnedSite)

                pinBox.appendChild(add)
            }

            // --- Drag-and-drop for tasks (pure Pointer Events) ---
            let taskDragState = null

            const setupTaskDragAndDrop = (item, index) => {
                item.dataset.taskIndex = index

                let pointerStartX = 0
                let pointerStartY = 0
                let dragActive = false
                let longPressTimer = null
                let longPressFired = false
                let suppressClick = false
                let ghost = null
                let ghostOffsetX = 0
                let ghostOffsetY = 0

                const cancelLongPress = () => {
                    if (longPressTimer) {
                        clearTimeout(longPressTimer)
                        longPressTimer = null
                    }
                }

                const cleanup = () => {
                    if (ghost) { ghost.remove(); ghost = null }
                    item.classList.remove('task-dragging')
                    document.querySelectorAll('.task-drag-over').forEach((el) =>
                        el.classList.remove('task-drag-over')
                    )
                    dragActive = false
                }

                item.addEventListener('pointerdown', (e) => {
                    if (e.button !== 0 && e.pointerType === 'mouse') return
                    if (e.target.closest('.task-remove')) return

                    pointerStartX = e.clientX
                    pointerStartY = e.clientY
                    dragActive = false
                    longPressFired = false
                    suppressClick = false

                    longPressTimer = setTimeout(() => {
                        if (!item.isConnected) return
                        if (dragActive) return
                        longPressFired = true
                        showActionsOnItem(item, 'task-actions-visible')
                        navigator.vibrate?.(15)
                    }, 350)
                })

                item.addEventListener('pointermove', (e) => {
                    if (!longPressTimer && !dragActive) return

                    const dx = e.clientX - pointerStartX
                    const dy = e.clientY - pointerStartY
                    const dist = Math.sqrt(dx * dx + dy * dy)

                    if (!dragActive && dist > 12) {
                        cancelLongPress()
                        dragActive = true
                        suppressClick = true
                        taskDragState = { sourceIndex: index }
                        item.classList.add('task-dragging')
                        try { item.setPointerCapture(e.pointerId) } catch {}
                        if (activeLongPressItem === item) clearLongPressItem()

                        const rect = item.getBoundingClientRect()
                        ghostOffsetX = e.clientX - rect.left
                        ghostOffsetY = e.clientY - rect.top
                        ghost = item.cloneNode(true)
                        ghost.classList.add('task-ghost')
                        ghost.style.left = (e.clientX - ghostOffsetX) + 'px'
                        ghost.style.top = (e.clientY - ghostOffsetY) + 'px'
                        ghost.style.width = rect.width + 'px'
                        document.body.appendChild(ghost)
                    }

                    if (!dragActive) return

                    e.preventDefault()

                    if (ghost) {
                        ghost.style.left = (e.clientX - ghostOffsetX) + 'px'
                        ghost.style.top = (e.clientY - ghostOffsetY) + 'px'
                    }

                    const target = document.elementFromPoint(e.clientX, e.clientY)
                    const overItem = target?.closest('.task-item[data-task-index]')
                    document.querySelectorAll('.task-drag-over').forEach((el) =>
                        el.classList.remove('task-drag-over')
                    )
                    if (overItem && overItem !== item) overItem.classList.add('task-drag-over')
                }, { passive: false })

                const finishDrag = (e) => {
                    cancelLongPress()
                    if (!dragActive) {
                        cleanup()
                        return
                    }

                    let dropIndex = -1
                    if (ghost) ghost.style.display = 'none'
                    const target = document.elementFromPoint(e.clientX, e.clientY)
                    const overItem = target?.closest('.task-item[data-task-index]')

                    if (overItem && overItem !== item) {
                        dropIndex = +overItem.dataset.taskIndex
                    }

                    cleanup()

                    if (dropIndex < 0) return
                    const fromIndex = index
                    if (fromIndex === dropIndex) return

                    const insertAt = fromIndex < dropIndex ? dropIndex - 1 : dropIndex
                    const tasks = getQuickTasks()
                    const moved = tasks.splice(fromIndex, 1)[0]
                    const clampedInsert = Math.max(0, Math.min(insertAt, tasks.length))
                    tasks.splice(clampedInsert, 0, moved)
                    setQuickTasks(tasks)
                    taskDragState = null
                    renderQuickTasks()
                }

                item.addEventListener('pointerup', finishDrag)
                item.addEventListener('pointercancel', () => { cancelLongPress(); cleanup() })

                item.addEventListener('click', (e) => {
                    if (suppressClick) {
                        e.preventDefault()
                        e.stopPropagation()
                        suppressClick = false
                    }
                }, true)
            }

            // Auto-migrate legacy bundled-wallpaper paths (root → wallpapers/)
            const migrateBundledVideoPath = (value) => {
                if (typeof value !== 'string') return value
                const match = value.match(/^\.?\/?(ba_pv[\w-]*\.mp4)$/i)
                if (match) return `./wallpapers/${match[1]}`
                return value
            }

            const normalizeVideoSource = (source) => {
                let value = `${source ?? ''}`.trim()
                if (!value) return defaultBackgroundVideo
                value = migrateBundledVideoPath(value)

                if (/^[a-zA-Z]:[\\/]/.test(value))
                    return `file:///${value.replace(/\\/g, '/')}`

                // Reject dangerous schemes
                if (/^(javascript|vbscript|blob):/i.test(value)) return defaultBackgroundVideo
                if (/^data:/i.test(value) && !/^data:video\//i.test(value)) return defaultBackgroundVideo

                if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(value)) {
                    // Only allow http, https, file
                    if (!/^(https?|file):/i.test(value)) return defaultBackgroundVideo
                    return value
                }
                if (value.startsWith('//')) return `https:${value}`
                if (value.startsWith('./') || value.startsWith('../')) return value
                if (value.startsWith('/')) return value

                return `./${value}`
            }

            const getBackgroundVideoSource = () => {
                const saved = localStorage.getItem(backgroundVideoStorageKey)
                if (!saved) return defaultBackgroundVideo
                const migrated = migrateBundledVideoPath(saved)
                if (migrated !== saved) {
                    localStorage.setItem(backgroundVideoStorageKey, migrated)
                }
                return migrated
            }

            const setBackgroundVideoSource = (source) => {
                const nextSource = normalizeVideoSource(source)
                localStorage.setItem(backgroundVideoStorageKey, nextSource)
                applyBackgroundVideo(nextSource)
                return nextSource
            }

            const applyBackgroundVideo = (
                source = getBackgroundVideoSource()
            ) => {
                const bg = id('bg')
                const nextSource = normalizeVideoSource(source)

                // bg.src returns the resolved absolute URL; resolve nextSource for comparison
                const resolvedNext = new URL(nextSource, location.href).href
                if (bg.src === resolvedNext) return

                bg.src = nextSource
                bg.load()
                bg.play().catch(() => {})
            }

            const getBackgroundShade = () => {
                const raw = localStorage.getItem(backgroundShadeStorageKey)
                if (raw === null) return 0.1875
                const value = +raw
                return Number.isFinite(value) ? value : 0.1875
            }

            const applyBackgroundShade = (shade = getBackgroundShade()) => {
                const nextShade = Math.max(0, Math.min(0.45, +shade))
                localStorage.setItem(backgroundShadeStorageKey, nextShade)
                id('overlay').style.background =
                    `radial-gradient(circle, rgba(0, 0, 0, ${nextShade}) 0%, rgba(0, 0, 0, 0) 50%)`
            }

            const getQuickTasks = () => {
                const saved = localStorage.getItem(quickTasksStorageKey)
                if (!saved) return []

                try {
                    const parsed = JSON.parse(saved)
                    if (!Array.isArray(parsed)) return []

                    return parsed
                        .map((task) => ({
                            text: `${task?.text ?? ''}`.trim(),
                            done: !!task?.done
                        }))
                        .filter((task) => task.text)
                } catch {
                    return []
                }
            }

            const setQuickTasks = (tasks) => {
                localStorage.setItem(
                    quickTasksStorageKey,
                    JSON.stringify(tasks)
                )
            }

            const getTasksCollapsed = () =>
                localStorage.getItem(tasksCollapsedStorageKey) === 'true'

            const setTasksCollapsed = (val) =>
                localStorage.setItem(tasksCollapsedStorageKey, val ? 'true' : 'false')

            const getNoteCollapsed = () =>
                localStorage.getItem(noteCollapsedStorageKey) === 'true'

            const setNoteCollapsed = (val) =>
                localStorage.setItem(noteCollapsedStorageKey, val ? 'true' : 'false')

            const renderQuickTasks = () => {
                const taskList = id('widget-task-list')
                if (!taskList) return

                // Clear orphan drag/dragging classes defensively
                document.querySelectorAll('.task-dragging, .task-drag-over').forEach((el) =>
                    el.classList.remove('task-dragging', 'task-drag-over')
                )
                // Clear long-press state before DOM rebuild
                clearLongPressItem()

                taskList.replaceChildren()

                const tasks = getQuickTasks()

                tasks.forEach((task, index) => {
                    const item = document.createElement('div')
                    item.className = `task-item${task.done ? ' -done' : ''}`

                    const handle = document.createElement('span')
                    handle.className = 'task-handle'
                    handle.title = 'Drag to reorder'
                    handle.setAttribute('aria-hidden', 'true')
                    handle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><circle cx="4" cy="2" r="1.25"/><circle cx="10" cy="2" r="1.25"/><circle cx="4" cy="7" r="1.25"/><circle cx="10" cy="7" r="1.25"/><circle cx="4" cy="12" r="1.25"/><circle cx="10" cy="12" r="1.25"/></svg>`

                    const check = document.createElement('input')
                    check.type = 'checkbox'
                    check.className = 'task-check'
                    check.checked = task.done
                    check.ariaLabel = task.text
                    check.addEventListener('change', () => {
                        const tasks = getQuickTasks()
                        tasks[index].done = check.checked
                        setQuickTasks(tasks)
                        renderQuickTasks()
                    })

                    const text = document.createElement('span')
                    text.textContent = task.text

                    // Keyboard reordering: Alt+Up / Alt+Down on the text span
                    text.setAttribute('tabindex', '0')
                    text.addEventListener('keydown', (event) => {
                        if (!event.altKey) return
                        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
                        event.preventDefault()
                        const dir = event.key === 'ArrowUp' ? -1 : 1
                        const currentTasks = getQuickTasks()
                        const newIndex = index + dir
                        if (newIndex < 0 || newIndex >= currentTasks.length) return
                        const moved = currentTasks.splice(index, 1)[0]
                        currentTasks.splice(newIndex, 0, moved)
                        setQuickTasks(currentTasks)
                        renderQuickTasks()
                        requestAnimationFrame(() => {
                            const spans = taskList.querySelectorAll('.task-item span[tabindex]')
                            spans[newIndex]?.focus()
                        })
                    })

                    const remove = document.createElement('button')
                    remove.type = 'button'
                    remove.className = 'task-remove'
                    remove.title = `Remove ${task.text}`
                    remove.ariaLabel = `Remove ${task.text}`
                    remove.innerHTML = removePinnedSiteIcon
                    remove.addEventListener('click', () => {
                        setQuickTasks(
                            getQuickTasks().filter(
                                (_, taskIndex) => taskIndex !== index
                            )
                        )
                        renderQuickTasks()
                    })

                    item.append(handle, check, text, remove)
                    taskList.appendChild(item)
                    setupTaskDragAndDrop(item, index)
                })

                // Update widget collapsed/visible state
                const widget = id('tasks-widget')
                if (widget) {
                    const collapsed = getTasksCollapsed()
                    const collapseBtn = widget.querySelector('.widget-collapse')
                    widget.classList.toggle('-collapsed', collapsed)
                    if (collapseBtn) {
                        collapseBtn.setAttribute('aria-expanded', String(!collapsed))
                        collapseBtn.setAttribute('aria-label', collapsed ? 'Expand tasks' : 'Collapse tasks')
                    }
                }
            }

            const addQuickTask = () => {
                const taskInput = id('widget-task-input')
                if (!taskInput) return
                const text = taskInput.value.trim()
                if (!text) return

                setQuickTasks([...getQuickTasks(), { text, done: false }])
                taskInput.value = ''
                renderQuickTasks()
            }

            const setupTasksWidget = () => {
                const widget = id('tasks-widget')
                if (!widget) return

                const collapseBtn = widget.querySelector('.widget-collapse')
                const addBtn = widget.querySelector('.widget-add-btn')
                const taskInput = id('widget-task-input')
                const addTaskBtn = id('widget-task-add')

                if (addTaskBtn) addTaskBtn.innerHTML = addPinnedSiteIcon

                if (collapseBtn) {
                    collapseBtn.addEventListener('click', () => {
                        const next = !getTasksCollapsed()
                        setTasksCollapsed(next)
                        renderQuickTasks()
                    })
                }

                if (addBtn) {
                    addBtn.addEventListener('click', () => {
                        // Expand if collapsed, then focus input
                        if (getTasksCollapsed()) {
                            setTasksCollapsed(false)
                            renderQuickTasks()
                        }
                        taskInput?.focus()
                    })
                }

                if (addTaskBtn) {
                    addTaskBtn.addEventListener('click', addQuickTask)
                }

                if (taskInput) {
                    taskInput.addEventListener('keydown', (event) => {
                        if (event.key !== 'Enter') return
                        event.preventDefault()
                        addQuickTask()
                    })
                }

                renderQuickTasks()
            }

            const applyNoteCollapsed = () => {
                const widget = id('note-widget')
                if (!widget) return
                const collapsed = getNoteCollapsed()
                const collapseBtn = widget.querySelector('.widget-collapse[data-widget="note"]')
                widget.classList.toggle('-collapsed', collapsed)
                if (collapseBtn) {
                    collapseBtn.setAttribute('aria-expanded', String(!collapsed))
                    collapseBtn.setAttribute('aria-label', collapsed ? 'Expand note' : 'Collapse note')
                }
            }

            const setupNoteWidget = () => {
                const widget = id('note-widget')
                if (!widget) return

                const collapseBtn = widget.querySelector('.widget-collapse[data-widget="note"]')

                if (collapseBtn) {
                    collapseBtn.addEventListener('click', () => {
                        const next = !getNoteCollapsed()
                        setNoteCollapsed(next)
                        applyNoteCollapsed()
                    })
                }

                applyNoteCollapsed()
            }

            const updateVideoToggleIcon = () => {
                const toggle = id('video-toggle-fab')
                if (!toggle) return
                toggle.innerHTML = id('bg').paused ? playToolIcon : pauseToolIcon
            }

            // --- Settings tab helpers ---
            const _validSettingsTabs = new Set(['icon', 'search', 'profile', 'data'])

            const getSettingsTab = () => {
                const saved = localStorage.getItem(settingsTabStorageKey)
                return (saved && _validSettingsTabs.has(saved)) ? saved : 'icon'
            }

            const setSettingsTab = (t) => {
                if (_validSettingsTabs.has(t)) {
                    localStorage.setItem(settingsTabStorageKey, t)
                }
            }

            const applySettingsTab = (t) => {
                if (!_validSettingsTabs.has(t)) t = 'icon'

                document.querySelectorAll('.settings-tab').forEach((btn) => {
                    const isActive = btn.dataset.settingsTab === t
                    btn.setAttribute('aria-selected', isActive ? 'true' : 'false')
                })

                document.querySelectorAll('[data-settings-section]').forEach((section) => {
                    section.classList.toggle('-active', section.dataset.settingsSection === t)
                })
            }

            const setToolView = (view) => {
                const panel = id('quick-panel')
                const current = panel.dataset.view
                const nextView = current === view ? '' : view

                panel.dataset.view = nextView
                panel.classList.toggle('-open', !!nextView)

                document
                    .querySelectorAll('[data-tool-view]')
                    .forEach((button) =>
                        button.classList.toggle(
                            'tool-active',
                            button.dataset.toolView === nextView
                        )
                    )

                document
                    .querySelectorAll('[data-view-panel]')
                    .forEach((viewPanel) =>
                        viewPanel.classList.toggle(
                            '-open',
                            viewPanel.dataset.viewPanel === nextView
                        )
                    )

                if (nextView === 'settings') {
                    applySettingsTab(getSettingsTab())
                }
            }

            // --- Profile / greeting ---
            const getProfileName = () =>
                localStorage.getItem(profileNameStorageKey) || ''

            const getGreeting = () => {
                const hour = new Date().getHours()
                if (hour >= 5 && hour < 12) return 'Good morning'
                if (hour >= 12 && hour < 17) return 'Good afternoon'
                if (hour >= 17 && hour < 21) return 'Good evening'
                return 'Good night'
            }

            const renderGreeting = () => {
                const el = id('greeting')
                if (!el) return
                const name = getProfileName()
                el.textContent = name ? `${getGreeting()}, ${name}` : getGreeting()
            }

            // --- Export / Import ---
            const exportSettings = () => {
                const data = {}
                appStorageKeys.forEach((key) => {
                    const val = localStorage.getItem(key)
                    if (val !== null) data[key] = val
                })
                const blob = new Blob([JSON.stringify(data, null, 2)], {
                    type: 'application/json'
                })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = `newtab-settings-${new Date().toISOString().slice(0, 10)}.json`
                a.click()
                URL.revokeObjectURL(url)
            }

            const importSettings = () => {
                const input = document.createElement('input')
                input.type = 'file'
                input.accept = 'application/json,.json'
                input.addEventListener('change', () => {
                    const file = input.files[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => {
                        try {
                            const parsed = JSON.parse(reader.result)
                            if (typeof parsed !== 'object' || parsed === null)
                                throw new Error('Invalid format')

                            let imported = 0
                            appStorageKeys.forEach((key) => {
                                if (!Object.prototype.hasOwnProperty.call(parsed, key)) return
                                const val = parsed[key]
                                if (typeof val !== 'string') return

                                // Per-key sanitization and validation
                                if (key === backgroundVideoStorageKey) {
                                    const normalized = normalizeVideoSource(val)
                                    if (normalized === defaultBackgroundVideo && val !== defaultBackgroundVideo) return
                                    localStorage.setItem(key, normalized)
                                    imported++
                                    return
                                }

                                if (key === pinnedSitesStorageKey) {
                                    try {
                                        const sites = JSON.parse(val)
                                        if (!Array.isArray(sites)) return
                                        const cleaned = cleanPinnedSites(sites)
                                        if (!cleaned.length && sites.length) return
                                        localStorage.setItem(key, JSON.stringify(cleaned))
                                        imported++
                                    } catch { /* skip */ }
                                    return
                                }

                                if (key === quickTasksStorageKey) {
                                    try {
                                        const tasks = JSON.parse(val)
                                        if (!Array.isArray(tasks)) return
                                        const cleaned = tasks
                                            .filter((t) => t && typeof t.text === 'string' && t.text.trim())
                                            .map((t) => ({ text: t.text.trim(), done: !!t.done }))
                                        localStorage.setItem(key, JSON.stringify(cleaned))
                                        imported++
                                    } catch { /* skip */ }
                                    return
                                }

                                if (key === tabIconStorageKey) {
                                    if (val.length > 1000) return
                                    if (!isImagePath(val) && !/^[\s\S]{1,10}$/.test(val)) return
                                    localStorage.setItem(key, val)
                                    imported++
                                    return
                                }

                                if (key === profileNameStorageKey) {
                                    const trimmed = val.slice(0, 100)
                                    localStorage.setItem(key, trimmed)
                                    imported++
                                    return
                                }

                                if (key === backgroundPlaylistStorageKey) {
                                    try {
                                        const playlist = JSON.parse(val)
                                        if (!Array.isArray(playlist)) return
                                        // Only import preset items (file items reference device-local blobs)
                                        const validPresetSrcs = backgroundVideoPresets.map((p) => p.src)
                                        const cleaned = playlist.filter(
                                            (item) =>
                                                item &&
                                                item.kind === 'preset' &&
                                                typeof item.src === 'string' &&
                                                validPresetSrcs.includes(item.src) &&
                                                typeof item.name === 'string'
                                        )
                                        localStorage.setItem(key, JSON.stringify(cleaned))
                                        imported++
                                    } catch { /* skip */ }
                                    return
                                }

                                if (key === searchEngineStorageKey) {
                                    if (typeof val !== 'string' || !searchEngines[val]) return
                                    localStorage.setItem(key, val)
                                    imported++
                                    return
                                }

                                if (key === settingsTabStorageKey) {
                                    const validTabs = ['icon', 'search', 'profile', 'data']
                                    if (typeof val !== 'string' || !validTabs.includes(val)) return
                                    localStorage.setItem(key, val)
                                    imported++
                                    return
                                }

                                // Default: just store the string value
                                localStorage.setItem(key, val)
                                imported++
                            })

                            if (imported === 0) {
                                alert('No recognized settings in this file.')
                                return
                            }
                            location.reload()
                        } catch {
                            alert('Invalid settings file.')
                        }
                    }
                    reader.readAsText(file)
                })
                input.click()
            }

            // --- Keyboard shortcuts modal ---
            let shortcutsModalOpen = false
            let shortcutsModalReturnFocus = null

            const openShortcutsModal = () => {
                const modal = id('shortcuts-modal')
                if (!modal) return
                shortcutsModalReturnFocus = document.activeElement
                shortcutsModalOpen = true
                modal.removeAttribute('hidden')
                modal.querySelector('.shortcuts-close').focus()
            }

            const closeShortcutsModal = () => {
                const modal = id('shortcuts-modal')
                if (!modal) return
                shortcutsModalOpen = false
                modal.setAttribute('hidden', '')
                if (shortcutsModalReturnFocus?.isConnected) {
                    shortcutsModalReturnFocus.focus()
                } else {
                    id('playlist-launcher')?.focus()
                }
                shortcutsModalReturnFocus = null
            }

            const trapModalFocus = (event) => {
                if (!shortcutsModalOpen) return
                const modal = id('shortcuts-modal')
                if (!modal) return
                const focusable = Array.from(
                    modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
                ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
                if (!focusable.length) return
                const first = focusable[0]
                const last = focusable[focusable.length - 1]
                if (event.key === 'Tab') {
                    if (event.shiftKey) {
                        if (document.activeElement === first) {
                            event.preventDefault()
                            last.focus()
                        }
                    } else {
                        if (document.activeElement === last) {
                            event.preventDefault()
                            first.focus()
                        }
                    }
                }
            }

            const setupQuickTools = () => {
                id('tool-settings').innerHTML = settingsToolIcon
                id('tab-icon-apply').innerHTML = applyToolIcon
                id('tab-icon-reset').innerHTML = resetToolIcon
                id('settings-export').innerHTML = `${exportToolIcon}<span>Export</span>`
                id('settings-import').innerHTML = `${importToolIcon}<span>Import</span>`
                applyTabIcon()

                id('quick-note').value =
                    localStorage.getItem(quickNoteStorageKey) || ''
                id('tab-icon-value').value = getTabIconValue()
                id('profile-name').value = getProfileName()

                document
                    .querySelectorAll('[data-tool-view]')
                    .forEach((button) =>
                        button.addEventListener('click', () =>
                            setToolView(button.dataset.toolView)
                        )
                    )

                // Settings tab strip
                document.querySelectorAll('.settings-tab').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        const t = btn.dataset.settingsTab
                        setSettingsTab(t)
                        applySettingsTab(t)
                    })
                })

                id('bg').addEventListener('play', updateVideoToggleIcon)
                id('bg').addEventListener('pause', updateVideoToggleIcon)

                // Play/pause FAB
                const fabToggle = id('video-toggle-fab')
                if (fabToggle) {
                    updateVideoToggleIcon()
                    fabToggle.addEventListener('click', () => {
                        const bg = id('bg')
                        if (bg.paused) {
                            bg.play().catch(() => {})
                        } else {
                            bg.pause()
                        }
                    })
                }

                // Shade slider in playlist modal
                const shadeSlider = id('bg-shade')
                if (shadeSlider) {
                    shadeSlider.addEventListener('input', (event) =>
                        applyBackgroundShade(event.currentTarget.value)
                    )
                }

                let quickNoteDebounce
                id('quick-note').addEventListener('input', (event) => {
                    clearTimeout(quickNoteDebounce)
                    const val = event.currentTarget.value
                    quickNoteDebounce = setTimeout(() => {
                        localStorage.setItem(quickNoteStorageKey, val)
                    }, 250)
                })

                id('tab-icon-apply').addEventListener('click', () => {
                    const value = applyTabIcon(id('tab-icon-value').value)
                    id('tab-icon-value').value = value
                })

                id('tab-icon-value').addEventListener('keydown', (event) => {
                    if (event.key !== 'Enter') return
                    event.preventDefault()
                    id('tab-icon-apply').click()
                })

                id('tab-icon-reset').addEventListener('click', resetTabIcon)

                id('profile-name').addEventListener('input', (event) => {
                    localStorage.setItem(profileNameStorageKey, event.currentTarget.value.trim())
                    renderGreeting()
                })

                // Search engine selector
                const searchEngineSelect = id('search-engine')
                if (searchEngineSelect) {
                    searchEngineSelect.value = getSearchEngine()
                    searchEngineSelect.addEventListener('change', () => {
                        const val = searchEngineSelect.value
                        if (searchEngines[val]) {
                            cancelInflight()
                            localStorage.setItem(searchEngineStorageKey, val)
                        }
                    })
                }

                id('settings-export').addEventListener('click', exportSettings)
                id('settings-import').addEventListener('click', importSettings)

                // Shortcuts modal close button
                const shortcutsClose = document.querySelector('.shortcuts-close')
                if (shortcutsClose) {
                    shortcutsClose.addEventListener('click', closeShortcutsModal)
                }

                // Close modal on backdrop click
                const modal = id('shortcuts-modal')
                if (modal) {
                    modal.addEventListener('click', (e) => {
                        if (e.target === modal) closeShortcutsModal()
                    })
                }

            }

            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden' && !playlistState.items.length)
                    localStorage.setItem('bg:time', id('bg').currentTime)
            })

            // --- Safe math expression evaluator (no eval / new Function) ---
            // Tokenizer + shunting-yard → postfix → evaluate
            const calcTokenize = (expr) => {
                const tokens = []
                let i = 0
                while (i < expr.length) {
                    const ch = expr[i]
                    if (ch === ' ') { i++; continue }
                    if (ch >= '0' && ch <= '9' || ch === '.') {
                        let num = ''
                        while (i < expr.length && (expr[i] >= '0' && expr[i] <= '9' || expr[i] === '.')) {
                            num += expr[i++]
                        }
                        if (!/^(\d+\.?\d*|\.\d+)$/.test(num)) return null
                        const parsed = parseFloat(num)
                        if (!Number.isFinite(parsed)) return null
                        tokens.push({ type: 'num', val: parsed })
                        continue
                    }
                    if ('+-*/()'.includes(ch)) {
                        // Unary minus: emitted as 'neg' token when - appears at position 0,
                        // right after another binary operator, or right after '('
                        if (ch === '-') {
                            const prev = tokens[tokens.length - 1]
                            const isUnary = !prev || prev.type === 'op' && (prev.val === '+' || prev.val === '-' || prev.val === '*' || prev.val === '/') || prev.val === '('
                            if (isUnary) {
                                tokens.push({ type: 'neg', val: 'neg' })
                                i++
                                continue
                            }
                        }
                        tokens.push({ type: 'op', val: ch })
                        i++
                        continue
                    }
                    // Unexpected character — reject
                    return null
                }
                return tokens
            }

            // neg has higher precedence than * and / and is right-associative
            const calcPrec = { '+': 1, '-': 1, '*': 2, '/': 2, 'neg': 3 }
            const calcRightAssoc = { 'neg': true }

            const calcEvalPostfix = (postfix) => {
                const stack = []
                for (const tok of postfix) {
                    if (tok.type === 'num') {
                        stack.push(tok.val)
                    } else if (tok.type === 'neg') {
                        if (stack.length < 1) return null
                        stack.push(-stack.pop())
                    } else {
                        if (stack.length < 2) return null
                        const b = stack.pop()
                        const a = stack.pop()
                        if (tok.val === '+') stack.push(a + b)
                        else if (tok.val === '-') stack.push(a - b)
                        else if (tok.val === '*') stack.push(a * b)
                        else if (tok.val === '/') {
                            if (b === 0) return null
                            stack.push(a / b)
                        }
                    }
                }
                return stack.length === 1 ? stack[0] : null
            }

            const calcEval = (expr) => {
                // Must contain at least one operator character to qualify as expression
                if (!/[+\-*/]/.test(expr)) return null
                // Only allowed chars (no % — kept as plain arithmetic)
                if (/[^0-9+\-*/().\s]/.test(expr)) return null

                const tokens = calcTokenize(expr)
                if (!tokens) return null

                // Shunting-yard (handles unary neg as right-associative, prec 3)
                const output = []
                const ops = []

                for (const tok of tokens) {
                    if (tok.type === 'num') {
                        output.push(tok)
                    } else if (tok.type === 'neg') {
                        // Right-associative unary: only pop ops with strictly greater precedence
                        while (
                            ops.length &&
                            ops[ops.length - 1].val !== '(' &&
                            (ops[ops.length - 1].type === 'op' || ops[ops.length - 1].type === 'neg') &&
                            (calcPrec[ops[ops.length - 1].val] || 0) > (calcPrec['neg'] || 0)
                        ) {
                            output.push(ops.pop())
                        }
                        ops.push(tok)
                    } else if (tok.type === 'op' && tok.val in calcPrec) {
                        while (
                            ops.length &&
                            ops[ops.length - 1].val !== '(' &&
                            (ops[ops.length - 1].type === 'op' || ops[ops.length - 1].type === 'neg') &&
                            (calcPrec[ops[ops.length - 1].val] || 0) >= (calcPrec[tok.val] || 0)
                        ) {
                            output.push(ops.pop())
                        }
                        ops.push(tok)
                    } else if (tok.val === '(') {
                        ops.push(tok)
                    } else if (tok.val === ')') {
                        while (ops.length && ops[ops.length - 1].val !== '(') {
                            output.push(ops.pop())
                        }
                        if (!ops.length) return null // mismatched parens
                        ops.pop() // discard '('
                    }
                }

                while (ops.length) {
                    const op = ops.pop()
                    if (op.val === '(' || op.val === ')') return null
                    output.push(op)
                }

                const result = calcEvalPostfix(output)
                if (result === null || !Number.isFinite(result)) return null

                // Format: avoid unnecessary decimals; preserve large integers exactly
                const formatted = Number.isInteger(result) || Math.abs(result) >= 1e15
                    ? String(result)
                    : parseFloat(result.toPrecision(12)).toString()
                return formatted
            }

            const detectSearchMode = (currentMode, search) => {
                if (currentMode != null) {
                    const provider = getModeById(currentMode)

                    if (provider && !provider.match(search)) return null
                }

                const newProvider = linkProviders.find((p) => p.match(search))
                return newProvider ? newProvider.id : null
            }

            const getModeById = (id) => linkProviders.find((p) => p.id === id)

            const composeLink = (search) => {
                const mode = detectSearchMode(null, search)
                if (mode != null) {
                    const provider = getModeById(mode)
                    return provider.link(search)
                }

                return composeSearchUrl(search)
            }

            // --- Safe clipboard helper ---
            const copyText = (text) => {
                const promise = navigator.clipboard?.writeText?.(text)
                return promise && typeof promise.then === 'function'
                    ? promise
                    : Promise.reject(new Error('clipboard unavailable'))
            }

            const copyTextWithFallback = (text) =>
                copyText(text).catch(() => {
                    try {
                        const ta = document.createElement('textarea')
                        ta.value = text
                        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
                        document.body.appendChild(ta)
                        ta.select()
                        document.execCommand('copy')
                        document.body.removeChild(ta)
                    } catch { /* ignore */ }
                })

            // --- Engine-specific autocomplete ---
            let _suggestAbort = null

            const cancelInflight = () => {
                _suggestAbort?.abort()
                _suggestAbort = null
            }

            const fetchEngineSuggestions = (engineId, q) => {
                if (engineId === 'google') {
                    _suggestAbort?.abort()
                    _suggestAbort = new AbortController()
                    const url = searchEngines.google.suggest(q)
                    return fetch(url, { signal: _suggestAbort.signal })
                        .then((r) => r.json())
                        .then((json) => searchEngines.google.parseSuggest(json))
                        .catch((err) => {
                            if (err?.name === 'AbortError') throw err
                            console.warn('Google suggest failed:', err)
                            return []
                        })
                }

                if (engineId === 'naver') {
                    _suggestAbort?.abort()
                    _suggestAbort = new AbortController()
                    const url = `https://ac.search.naver.com/nx/ac?q=${encodeURIComponent(q)}&con=1&frm=nv&ans=2&r_format=json&r_enc=UTF-8&r_unicode=0&t_koreng=1&run=2&rev=4&q_enc=UTF-8&st=100&_callback=_n`
                    return fetch(url, { signal: _suggestAbort.signal })
                        .then((r) => r.text())
                        .then((txt) => {
                            // Response looks like: _n({...json...});
                            const start = txt.indexOf('(')
                            const end = txt.lastIndexOf(')')
                            if (start < 0 || end <= start) return []
                            const jsonStr = txt.slice(start + 1, end)
                            const data = JSON.parse(jsonStr)
                            const items = data?.items?.[0] ?? []
                            return items
                                .map((row) => Array.isArray(row) ? row[0] : row)
                                .filter((s) => typeof s === 'string')
                        })
                        .catch((err) => {
                            if (err?.name === 'AbortError') throw err
                            console.warn('Naver suggest failed:', err)
                            return []
                        })
                }

                return Promise.resolve([])
            }

            document.addEventListener(
                'DOMContentLoaded',
                async () => {
                    const searchBox = id('search-value')
                    const searchIcon = id('search-icon')
                    const modeIcon = id('search-icon-override')
                    const displayedHour = id('hour')
                    const displayedMinute = id('minute')

                    let mode = null

                    searchBox.focus()

                    applyBackgroundVideo()
                    applyBackgroundShade()

                    // Migration safety: if a stale quick-panel view from a removed tool
                    // was persisted in DOM data-view, reset it before setup runs.
                    const _panel = id('quick-panel')
                    if (['video', 'note', 'icon'].includes(_panel.dataset.view)) {
                        _panel.dataset.view = ''
                        _panel.classList.remove('-open')
                    }

                    setupQuickTools()
                    renderPinnedSites()
                    renderGreeting()
                    setupPlaylistModal()
                    patchVideoPresetDropdown()
                    setupPlaylistExportNote()
                    setupTasksWidget()
                    setupNoteWidget()

                    // Focus mode exit button
                    const focusExitBtn = id('focus-exit')
                    if (focusExitBtn) {
                        focusExitBtn.addEventListener('click', () => {
                            document.body.classList.remove('-focus-mode')
                        })
                    }

                    // Boot playlist BEFORE restoring bg:time (playlist ignores bg:time)
                    const playlistBooted = getStoredPlaylist().length > 0
                    await bootPlaylist()

                    // Continue video from last time — only when no playlist is active
                    if (!playlistBooted) {
                        const t = parseFloat(localStorage.getItem('bg:time'))
                        if (Number.isFinite(t) && t > 0) {
                            const bg = id('bg')
                            bg.currentTime = t
                        }
                    }

                    // Clock — align to next minute boundary then tick every 60s
                    const startClock = () => {
                        const time = new Date()
                        const hour = time.getHours()
                        const minute = time.getMinutes()

                        if (displayedMinute.textContent == minute) return

                        displayedMinute.textContent =
                            minute <= 9 ? `0${minute}` : minute

                        if (displayedHour.textContent != hour) {
                            displayedHour.textContent = hour
                        }

                        renderGreeting()
                    }

                    startClock()

                    setTimeout(() => {
                        startClock()
                        setInterval(startClock, 60000)
                    }, (60 - new Date().getSeconds()) * 1000)

                    // Cmd/Ctrl+K hint visibility
                    const isMac =
                        navigator.platform.toUpperCase().indexOf('MAC') >= 0

                    // Set platform-relevant aria-keyshortcuts on the search box
                    searchBox.setAttribute('aria-keyshortcuts', isMac ? 'Meta+K' : 'Control+K')

                    const kbdHint = id('search-kbd-hint')
                    if (kbdHint) {
                        kbdHint.textContent = isMac ? '⌘K' : 'Ctrl K'
                        const updateKbdHint = () => {
                            const shouldHide = document.activeElement === searchBox || searchBox.value.length > 0
                            kbdHint.classList.toggle('kbd-hint-hidden', shouldHide)
                        }
                        searchBox.addEventListener('focus', updateKbdHint)
                        searchBox.addEventListener('blur', updateKbdHint)
                        searchBox.addEventListener('input', updateKbdHint)
                    }

                    // Update shortcuts modal to show platform-relevant key names
                    const modalKbdFocus = document.querySelector('#shortcuts-modal .shortcut-row:first-child .shortcut-keys')
                    if (modalKbdFocus) {
                        modalKbdFocus.innerHTML = isMac
                            ? '<kbd>⌘</kbd><kbd>K</kbd><span class="sep">or</span><kbd>/</kbd>'
                            : '<kbd>Ctrl</kbd><kbd>K</kbd><span class="sep">or</span><kbd>/</kbd>'
                    }

                    // Wire modal focus traps
                    document.addEventListener('keydown', trapModalFocus)
                    document.addEventListener('keydown', trapPlaylistModalFocus)

                    id('status').addEventListener('click', () => {
                        displayWeather().catch(console.warn)
                    })

                    const suggestionTemplate = id('t-suggest')
                    const suggestionBox = id('suggestion')

                    if (!isMac) suggestionBox.classList.add('-custom-scrollbar')

                    const updateSuggestion = (suggestions = []) => {
                        suggestionBox.style.display = suggestions.length
                            ? 'flex'
                            : 'none'

                        while (suggestionBox.firstChild)
                            suggestionBox.removeChild(suggestionBox.firstChild)

                        suggestions.map((suggest) => {
                            const template =
                                suggestionTemplate.content.cloneNode(true)

                            const suggestion = template.children[0]
                            suggestion.textContent = suggest.label
                            suggestion.href = suggest.href

                            if (suggest.isCalc) {
                                suggestion.classList.add('-calc')
                                suggestion.setAttribute('aria-label', `Calculator result: ${suggest.calcResult}. Click to copy.`)
                                suggestion.addEventListener('click', (e) => {
                                    e.preventDefault()
                                    copyTextWithFallback(suggest.calcResult).finally(() => {
                                        showCalcCopied()
                                        updateSuggestion([])
                                        searchBox.focus()
                                    })
                                })
                            }

                            suggestion.addEventListener('keydown', (event) => {
                                const current = event.currentTarget

                                // Enter on calc suggestion: copy and clear
                                if (
                                    suggest.isCalc &&
                                    event.key === 'Enter'
                                ) {
                                    event.preventDefault()
                                    copyTextWithFallback(suggest.calcResult).finally(() => {
                                        showCalcCopied()
                                        searchBox.value = ''
                                        updateSuggestion([])
                                        searchBox.focus()
                                    })
                                    return
                                }

                                if (
                                    current === document.activeElement &&
                                    event.key === 'ArrowLeft'
                                ) {
                                    searchBox.focus()
                                    requestAnimationFrame(() => {
                                        searchBox.setSelectionRange(
                                            searchBox.value.length,
                                            searchBox.value.length
                                        )
                                    })
                                    return
                                }

                                if (
                                    current === document.activeElement &&
                                    event.key === 'ArrowDown'
                                ) {
                                    current.nextElementSibling?.focus()
                                    return
                                }

                                if (
                                    current === document.activeElement &&
                                    event.key === 'ArrowUp'
                                ) {
                                    if (current.previousElementSibling)
                                        current.previousElementSibling.focus()
                                    else {
                                        searchBox.focus()
                                        requestAnimationFrame(() => {
                                            searchBox.setSelectionRange(
                                                searchBox.value.length,
                                                searchBox.value.length
                                            )
                                        })
                                    }

                                    return
                                }

                                if (
                                    current === document.activeElement &&
                                    event.key === 'Tab'
                                ) {
                                    if (!suggest.isCalc) {
                                        searchBox.value = current.textContent
                                        requestAnimationFrame(() => {
                                            searchBox.focus()
                                            fetchSuggestion()
                                        })
                                    }
                                    return
                                }
                            })

                            suggestionBox.appendChild(template)

                            suggestionBox.scrollTo(0, 0)
                        })
                    }

                    // Calc hint shown briefly in placeholder area
                    let calcCopiedTimer = null
                    const showCalcCopied = () => {
                        searchBox.placeholder = 'Copied!'
                        clearTimeout(calcCopiedTimer)
                        calcCopiedTimer = setTimeout(() => {
                            searchBox.placeholder = 'Search'
                        }, 1500)
                    }

                    const fetchSuggestion = () => {
                        // Remove Japanese character joiner
                        let value = searchBox.value.replace(/\\\b/g, '')

                        if (!Number.isNaN(+value)) {
                            const index = +value
                            const pin = getPinnedSiteLink(index)

                            if (pin) {
                                return updateSuggestion([
                                    {
                                        label: getPinnedSiteLabel(pin),
                                        href: pin.href
                                    }
                                ])
                            }
                        }

                        if (!value) return updateSuggestion([])

                        // Inline calculator: try to evaluate expression
                        const calcResult = calcEval(value)

                        // Strip prefix from suggestion query
                        // 2-char prefixes: gh, yt, cl, so (+ space = 3 chars total)
                        // 3-char prefixes: gpt, ask, npm, mdn (+ space = 4 chars total)
                        let prefix = ''
                        if (
                            value.startsWith('gh ') ||
                            value.startsWith('yt ') ||
                            value.startsWith('cl ') ||
                            value.startsWith('so ')
                        ) {
                            prefix = value.slice(0, 2) + ' '
                            value = value.slice(3)
                        } else if (
                            value.startsWith('gpt ') ||
                            value.startsWith('ask ') ||
                            value.startsWith('npm ') ||
                            value.startsWith('mdn ')
                        ) {
                            prefix = value.slice(0, 3) + ' '
                            value = value.slice(4)
                        }

                        const engineId = getSearchEngine()

                        if (!value) {
                            const items = []
                            if (calcResult !== null) {
                                items.unshift({
                                    label: `= ${calcResult}`,
                                    href: '#calc',
                                    calcResult: calcResult,
                                    isCalc: true
                                })
                            }
                            updateSuggestion(items)
                            return
                        }

                        fetchEngineSuggestions(engineId, value)
                            .then((suggestions) => {
                                const items = suggestions.slice(0, 10).map((suggestion) => ({
                                    label: suggestion,
                                    href: composeLink(prefix + suggestion)
                                }))

                                // Prepend calc result if available
                                if (calcResult !== null) {
                                    items.unshift({
                                        label: `= ${calcResult}`,
                                        href: '#calc',
                                        calcResult: calcResult,
                                        isCalc: true
                                    })
                                }

                                updateSuggestion(items)
                            })
                            .catch(() => { /* aborted; newer request will render */ })
                    }

                    searchBox.addEventListener('input', () => {
                        const newMode = detectSearchMode(mode, searchBox.value)
                        if (newMode != null) {
                            mode = newMode
                            modeIcon.innerHTML = linkProviders
                                .find((p) => p.id === mode)
                                ?.icon(searchBox.value)

                            searchIcon.classList.add('fade-out-up')
                            modeIcon.classList.remove('fade-out-down')
                        } else {
                            mode = null
                            modeIcon.innerHTML = ''

                            searchIcon.classList.remove('fade-out-up')
                            modeIcon.classList.add('fade-out-down')
                        }
                    })

                    searchBox.addEventListener('input', fetchSuggestion, {
                        passive: true
                    })

                    // Submit handler — placed here so showCalcCopied & updateSuggestion are in scope
                    id('search').addEventListener('submit', (event) => {
                        event.preventDefault()

                        const rawVal = searchBox.value.replace(/\\\b/g, '')
                        const calcResult = calcEval(rawVal)
                        if (calcResult !== null) {
                            copyTextWithFallback(calcResult).finally(() => {
                                showCalcCopied()
                                searchBox.value = ''
                                updateSuggestion([])
                                searchBox.focus()
                            })
                            return
                        }

                        window.location.assign(composeLink(searchBox.value))
                    })

                    searchBox.addEventListener('keydown', (event) => {
                        if (
                            searchBox !== document.activeElement ||
                            event.key !== 'ArrowDown'
                        )
                            return

                        if (suggestionBox.firstElementChild)
                            requestAnimationFrame(() => {
                                suggestionBox.firstElementChild.focus()
                            })
                    })

                    const isFormField = (el) => {
                        if (!el) return false
                        const tag = el.tagName.toLowerCase()
                        return (
                            tag === 'input' ||
                            tag === 'textarea' ||
                            tag === 'select' ||
                            el.isContentEditable
                        )
                    }

                    document.addEventListener('keydown', (event) => {
                        // Ignore IME composition events
                        if (event.isComposing || event.keyCode === 229) return

                        // Ctrl/Cmd+K: focus search
                        if (
                            (event.ctrlKey || event.metaKey) &&
                            event.key.toLowerCase() === 'k'
                        ) {
                            event.preventDefault()
                            searchBox.focus()
                            searchBox.select()
                            return
                        }

                        // Ctrl/Cmd+.: toggle focus mode (skip when typing in a form field)
                        if (
                            (event.ctrlKey || event.metaKey) &&
                            event.key === '.' &&
                            !isFormField(document.activeElement)
                        ) {
                            event.preventDefault()
                            document.body.classList.toggle('-focus-mode')
                            return
                        }

                        if (event.key === 'Escape') {
                            if (playlistModalOpen) {
                                closePlaylistModal()
                                return
                            }
                            if (shortcutsModalOpen) {
                                closeShortcutsModal()
                                return
                            }
                            // Dismiss long-press action buttons
                            if (activeLongPressItem) {
                                clearLongPressItem()
                                return
                            }
                            // Close suggestion box first if visible
                            if (suggestionBox.style.display !== 'none' && suggestionBox.children.length > 0) {
                                updateSuggestion([])
                                searchBox.focus()
                                return
                            }
                            const panelOpen = id('quick-panel').classList.contains('-open')
                            if (panelOpen) {
                                setToolView('')
                                document.body.focus()
                                return
                            }
                            return
                        }

                        // V opens playlist modal (when not in a form field and no modal open)
                        if (
                            event.key.toLowerCase() === 'v' &&
                            !isFormField(document.activeElement) &&
                            !shortcutsModalOpen &&
                            !playlistModalOpen
                        ) {
                            event.preventDefault()
                            openPlaylistModal()
                            return
                        }

                        // / focuses search (when not in a form field)
                        if (event.key === '/' && !isFormField(document.activeElement)) {
                            event.preventDefault()
                            searchBox.focus()
                            searchBox.select()
                            return
                        }

                        // ? opens shortcuts modal (when not in a form field)
                        if (
                            event.key === '?' &&
                            !isFormField(document.activeElement)
                        ) {
                            event.preventDefault()
                            if (shortcutsModalOpen) {
                                closeShortcutsModal()
                            } else {
                                openShortcutsModal()
                            }
                            return
                        }
                    })

                    displayWeather(true).catch(console.warn)
                    startWeatherInterval(true)
                },
                {
                    once: true
                }
            )

            let isFetching = false

            const parseWeatherLocation = (value) => {
                if (!value) return null

                const [latitude, longitude] = `${value}`.split(',').map(Number)
                if (Number.isNaN(latitude) || Number.isNaN(longitude))
                    return null

                if (latitude < -90 || latitude > 90) return null
                if (longitude < -180 || longitude > 180) return null

                return { latitude, longitude }
            }

            const getSavedWeatherLocation = () =>
                parseWeatherLocation(
                    localStorage.getItem(weatherLocationStorageKey)
                )

            const saveWeatherLocation = ({ latitude, longitude }) => {
                localStorage.setItem(
                    weatherLocationStorageKey,
                    `${latitude},${longitude}`
                )
            }

            const getQueryWeatherLocation = () => {
                const query = new URL(location.href).searchParams
                return parseWeatherLocation(query.get('latlon'))
            }

            const requestBrowserWeatherLocation = () =>
                new Promise((resolve) => {
                    if (!navigator.geolocation) return resolve(null)

                    navigator.geolocation.getCurrentPosition(
                        ({ coords }) =>
                            resolve({
                                latitude: coords.latitude,
                                longitude: coords.longitude
                            }),
                        (error) => {
                            console.warn(error)
                            resolve(null)
                        },
                        {
                            enableHighAccuracy: false,
                            maximumAge: 60 * 60 * 1000,
                            timeout: 5000
                        }
                    )
                })

            const getWeatherLocation = async () => {
                const queryLocation = getQueryWeatherLocation()
                if (queryLocation) {
                    saveWeatherLocation(queryLocation)
                    return queryLocation
                }

                const savedLocation = getSavedWeatherLocation()
                if (savedLocation) return savedLocation

                const browserLocation = await requestBrowserWeatherLocation()
                if (browserLocation) {
                    saveWeatherLocation(browserLocation)
                    return browserLocation
                }

                return defaultWeatherLocation
            }

            const getWeatherData = async (initial = false) => {
                const lastSaved = localStorage.getItem('forecast-until')
                if (
                    lastSaved &&
                    localStorage.getItem('forecast-data') &&
                    Date.now() < new Date(lastSaved).getTime()
                )
                    try {
                        const cached = JSON.parse(
                            localStorage.getItem('forecast-data')
                        )
                        if (cached?.hourly?.time?.length) return cached
                    } catch {
                        localStorage.removeItem('forecast-data')
                        localStorage.removeItem('forecast-until')
                    }

                if (initial) throw new Error('No cached data')

                const { latitude, longitude } = await getWeatherLocation()

                if (isFetching) return
                isFetching = true

                try {
                    const data = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,rain,uv_index,cloud_cover,precipitation_probability&timezone=auto&forecast_days=14`
                    ).then((response) => response.json())

                    localStorage.setItem(
                        'forecast-until',
                        data.hourly.time.at(-1)
                    )

                    localStorage.setItem('forecast-data', JSON.stringify(data))

                    return data
                } finally {
                    isFetching = false
                }
            }

            const icon = (name) => id(`icon-${name}`)

            const displayWeather = async (initial = false) => {
                const data = await getWeatherData(initial).catch((error) => {
                    console.warn(error)
                    return null
                })

                if (!data?.hourly) return

                const {
                    latitude,
                    longitude,
                    elevation,
                    hourly: {
                        time: times,
                        temperature_2m: temperatures,
                        rain: rains,
                        uv_index: uvIndices,
                        cloud_cover: cloudCovers,
                        precipitation_probability: predictions
                    }
                } = data

                const startAt = new Date(times[0]).getTime()
                const secondAt = new Date(times[1]).getTime()
                const interval = secondAt - startAt

                const hour = new Date().getHours()
                const currentTime = new Date().getTime()
                const index = Math.floor((currentTime - startAt) / interval)

                const temperature = temperatures[index]
                const prediction = predictions[index]
                const uvIndex = uvIndices[index]
                const cloudCover = cloudCovers[index]
                const isNight = hour < 6 || hour > 18

                let iconName = ''

                if (prediction > 70) iconName = 'rain'
                else if (prediction > 40) iconName = 'drizzle'
                else if (cloudCover > 50) iconName = 'cloud'
                else if (uvIndex >= 6) iconName = 'sun'
                else if (isNight) iconName = 'moon'
                else iconName = 'sun'

                const weatherIconBox = id('weather-icon')
                while (weatherIconBox.firstChild) weatherIconBox.removeChild(weatherIconBox.firstChild)

                weatherIconBox.appendChild(id(`icon-${iconName}`).content.cloneNode(true))

                id('temperature').textContent = Math.round(temperature)
                id('rain').textContent = Math.round(prediction)
                id('uv-index').textContent = Math.round(uvIndex)
            }

            let weatherIntervalStarted = false

            const startWeatherInterval = (initial = false) => {
                if (initial && !weatherIntervalStarted) {
                    weatherIntervalStarted = true
                    // Align to next hour boundary, then tick every hour
                    const now = new Date()
                    const msToNextHour =
                        (60 - now.getMinutes()) * 60 * 1000 -
                        now.getSeconds() * 1000 -
                        now.getMilliseconds()
                    setTimeout(() => {
                        displayWeather().catch(console.warn)
                        setInterval(() => displayWeather().catch(console.warn), 3600000)
                    }, Math.max(msToNextHour, 1000))
                }
            }

            // =========================================================
            // PLAYLIST FEATURE
            // =========================================================

            // --- IndexedDB helpers ---
            const DB_NAME = 'wallpaper-db'
            const DB_STORE = 'videos'
            const DB_VERSION = 1

            const openWallpaperDB = () =>
                new Promise((resolve, reject) => {
                    const req = indexedDB.open(DB_NAME, DB_VERSION)
                    req.onupgradeneeded = (e) => {
                        const db = e.target.result
                        if (!db.objectStoreNames.contains(DB_STORE)) {
                            db.createObjectStore(DB_STORE, { keyPath: 'id' })
                        }
                    }
                    req.onsuccess = (e) => resolve(e.target.result)
                    req.onerror = () => reject(req.error)
                    req.onblocked = () => reject(new Error('DB blocked by other tab'))
                })

            const generateUUID = () => {
                if (crypto.randomUUID) return crypto.randomUUID()
                return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
                    const r = (Math.random() * 16) | 0
                    const v = c === 'x' ? r : (r & 0x3) | 0x8
                    return v.toString(16)
                })
            }

            const dbGetAll = async () => {
                const db = await openWallpaperDB()
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(DB_STORE, 'readonly')
                    const store = tx.objectStore(DB_STORE)
                    const req = store.getAll()
                    req.onsuccess = () => resolve(req.result || [])
                    req.onerror = () => reject(req.error)
                })
            }

            const dbGet = async (id) => {
                const db = await openWallpaperDB()
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(DB_STORE, 'readonly')
                    const store = tx.objectStore(DB_STORE)
                    const req = store.get(id)
                    req.onsuccess = () => resolve(req.result || null)
                    req.onerror = () => reject(req.error)
                })
            }

            const dbPut = async (record) => {
                const db = await openWallpaperDB()
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(DB_STORE, 'readwrite')
                    const store = tx.objectStore(DB_STORE)
                    const req = store.put(record)
                    req.onsuccess = () => resolve(req.result)
                    req.onerror = () => reject(req.error)
                })
            }

            const dbDelete = async (fileId) => {
                const db = await openWallpaperDB()
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(DB_STORE, 'readwrite')
                    const store = tx.objectStore(DB_STORE)
                    const req = store.delete(fileId)
                    req.onsuccess = () => resolve()
                    req.onerror = () => reject(req.error)
                })
            }

            // --- Playlist storage helpers ---
            const getStoredPlaylist = () => {
                const raw = localStorage.getItem(backgroundPlaylistStorageKey)
                if (!raw) return []
                const validPresetSrcs = backgroundVideoPresets.map((p) => p.src)
                try {
                    const parsed = JSON.parse(raw)
                    if (!Array.isArray(parsed)) return []
                    let migrated = false
                    const cleaned = parsed.reduce((acc, item) => {
                        if (!item || typeof item.name !== 'string') return acc
                        if (item.kind === 'preset') {
                            if (typeof item.src !== 'string') return acc
                            const migratedSrc = migrateBundledVideoPath(item.src)
                            if (migratedSrc !== item.src) {
                                migrated = true
                                item = { ...item, src: migratedSrc }
                            }
                            if (!validPresetSrcs.includes(item.src)) return acc
                            acc.push(item)
                            return acc
                        }
                        if (item.kind === 'file') {
                            if (typeof item.fileId !== 'string') return acc
                            acc.push(item)
                            return acc
                        }
                        return acc
                    }, [])
                    if (migrated) saveStoredPlaylist(cleaned)
                    return cleaned
                } catch {
                    return []
                }
            }

            const saveStoredPlaylist = (items) => {
                localStorage.setItem(backgroundPlaylistStorageKey, JSON.stringify(items))
            }

            const clearStoredPlaylist = () => {
                localStorage.removeItem(backgroundPlaylistStorageKey)
            }

            // --- Playlist runtime state ---
            const playlistState = { items: [], index: 0, urls: [], objectUrls: [] }

            // Cleans up previously created object URLs to free memory
            const revokePlaylistObjectUrls = () => {
                playlistState.objectUrls.forEach((u) => {
                    try { URL.revokeObjectURL(u) } catch { /* ignore */ }
                })
                playlistState.objectUrls = []
            }

            // --- Live badge update ---
            const updatePlaylistBadge = () => {
                const badge = id('playlist-badge')
                if (!badge) return
                if (playlistState.items.length > 0) {
                    badge.removeAttribute('hidden')
                    badge.textContent = `${playlistState.index + 1}/${playlistState.items.length}`
                    badge.setAttribute('aria-label', `Playing ${playlistState.index + 1} of ${playlistState.items.length}`)
                } else {
                    badge.setAttribute('hidden', '')
                    badge.textContent = ''
                }
            }

            // --- Playlist ended/error handler (only one set attached at a time) ---
            let _playlistEndedHandler = null
            let _playlistErrorHandler = null
            let _playlistPlayingHandler = null
            let _consecutiveErrors = 0
            let _stallWatchdog = null

            const clearStallWatchdog = () => {
                clearTimeout(_stallWatchdog)
                _stallWatchdog = null
            }

            const armStallWatchdog = () => {
                clearStallWatchdog()
                _stallWatchdog = setTimeout(() => {
                    // Neither 'playing' nor 'ended' fired within 10s — advance
                    if (playlistState.items.length) playNext()
                }, 10000)
            }

            const detachPlaylistEndedHandler = () => {
                const bg = id('bg')
                if (_playlistEndedHandler) {
                    bg.removeEventListener('ended', _playlistEndedHandler)
                    _playlistEndedHandler = null
                }
                if (_playlistErrorHandler) {
                    bg.removeEventListener('error', _playlistErrorHandler)
                    _playlistErrorHandler = null
                }
                if (_playlistPlayingHandler) {
                    bg.removeEventListener('playing', _playlistPlayingHandler)
                    _playlistPlayingHandler = null
                }
                clearStallWatchdog()
                _consecutiveErrors = 0
            }

            const playNext = () => {
                if (!playlistState.items.length) return
                _consecutiveErrors = 0
                playlistState.index = (playlistState.index + 1) % playlistState.items.length
                const bg = id('bg')
                bg.src = playlistState.urls[playlistState.index]
                bg.load()
                bg.play().catch(() => {})
                armStallWatchdog()
                updatePlaylistBadge()
            }

            const attachPlaylistEndedHandler = () => {
                detachPlaylistEndedHandler()
                const bg = id('bg')

                _playlistPlayingHandler = () => {
                    _consecutiveErrors = 0
                    clearStallWatchdog()
                }
                bg.addEventListener('playing', _playlistPlayingHandler)

                _playlistEndedHandler = () => {
                    clearStallWatchdog()
                    playNext()
                }
                bg.addEventListener('ended', _playlistEndedHandler)

                // Skip broken videos; deactivate after 3 consecutive errors
                _playlistErrorHandler = () => {
                    clearStallWatchdog()
                    _consecutiveErrors++
                    if (_consecutiveErrors >= 3) {
                        deactivatePlaylist()
                        return
                    }
                    playNext()
                }
                bg.addEventListener('error', _playlistErrorHandler)
            }

            // --- Pulse animation on launcher ---
            const pulsePlaylistLauncher = () => {
                const launcher = id('playlist-launcher')
                if (!launcher) return
                const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                if (reducedMotion) return
                launcher.classList.remove('-pulse')
                void launcher.offsetWidth // reflow to restart animation
                launcher.classList.add('-pulse')
                launcher.addEventListener('animationend', () => launcher.classList.remove('-pulse'), { once: true })
            }

            // --- Activate playlist ---
            const activatePlaylist = async (items, { pulse = true } = {}) => {
                if (!items || !items.length) {
                    deactivatePlaylist()
                    return
                }

                // Clear stale bg:time when playlist takes over
                localStorage.removeItem('bg:time')

                // Resolve URLs for each item
                revokePlaylistObjectUrls()
                const urls = []

                for (const item of items) {
                    if (item.kind === 'preset') {
                        urls.push(item.src)
                    } else if (item.kind === 'file') {
                        const record = await dbGet(item.fileId).catch(() => null)
                        if (record && record.blob) {
                            const objUrl = URL.createObjectURL(record.blob)
                            playlistState.objectUrls.push(objUrl)
                            urls.push(objUrl)
                        } else {
                            urls.push(defaultBackgroundVideo)
                        }
                    } else {
                        urls.push(defaultBackgroundVideo)
                    }
                }

                playlistState.items = items.slice()
                playlistState.index = 0
                playlistState.urls = urls

                const bg = id('bg')
                bg.loop = false
                bg.src = urls[0]
                bg.load()
                bg.play().catch(() => {})

                attachPlaylistEndedHandler()
                armStallWatchdog()
                updatePlaylistBadge()
                if (pulse) pulsePlaylistLauncher()
                syncVideoToolPlaylistState()
            }

            const deactivatePlaylist = () => {
                detachPlaylistEndedHandler()
                revokePlaylistObjectUrls()
                playlistState.items = []
                playlistState.index = 0
                playlistState.urls = []
                clearStoredPlaylist()
                localStorage.removeItem('bg:time') // clear stale timestamp

                const bg = id('bg')
                bg.loop = true
                applyBackgroundVideo()

                updatePlaylistBadge()
                syncVideoToolPlaylistState()
            }

            // --- Sync video tool dropdown with playlist state ---
            const syncVideoToolPlaylistState = () => {
                const videoPreset = id('video-preset')
                if (!videoPreset) return

                if (playlistState.items.length > 0) {
                    // Ensure "Playlist active" option exists
                    let playlistOpt = videoPreset.querySelector('option[value="__playlist__"]')
                    if (!playlistOpt) {
                        playlistOpt = document.createElement('option')
                        playlistOpt.value = '__playlist__'
                        playlistOpt.textContent = 'Playlist active'
                        videoPreset.insertBefore(playlistOpt, videoPreset.firstChild)
                    }
                    videoPreset.value = '__playlist__'
                } else {
                    const playlistOpt = videoPreset.querySelector('option[value="__playlist__"]')
                    if (playlistOpt) playlistOpt.remove()

                    const currentVideo = getBackgroundVideoSource()
                    videoPreset.value = backgroundVideoPresets.some(
                        (p) => p.src === currentVideo
                    )
                        ? currentVideo
                        : ''
                }
            }

            // --- Boot: load playlist from storage on page load ---
            const bootPlaylist = async () => {
                const stored = getStoredPlaylist()
                if (!stored.length) return
                await activatePlaylist(stored, { pulse: false })
            }

            // =========================================================
            // PLAYLIST MODAL
            // =========================================================

            let playlistModalOpen = false
            let playlistModalReturnFocus = null
            // Draft selection inside the open modal (array of playlist items in order)
            let playlistDraft = []

            const openPlaylistModal = async () => {
                if (playlistModalOpen) return
                const modal = id('playlist-modal')
                if (!modal) return

                playlistModalReturnFocus = document.activeElement
                playlistModalOpen = true
                modal.removeAttribute('hidden')

                // Seed draft from current active playlist
                playlistDraft = playlistState.items.map((item) => ({ ...item }))

                // Sync shade slider to current value
                const shadeSlider = id('bg-shade')
                if (shadeSlider) shadeSlider.value = getBackgroundShade()

                updateRestoreHiddenButton()
                await renderPlaylistGrid()
                modal.querySelector('.playlist-close').focus()
            }

            const closePlaylistModal = (restoreFocus = true) => {
                const modal = id('playlist-modal')
                if (!modal) return
                playlistModalOpen = false
                modal.setAttribute('hidden', '')
                playlistDraft = []
                revokeGridObjectUrls()
                if (restoreFocus) {
                    if (playlistModalReturnFocus?.isConnected) {
                        playlistModalReturnFocus.focus()
                    } else {
                        id('playlist-launcher')?.focus()
                    }
                }
                playlistModalReturnFocus = null
            }

            const applyPlaylistModal = async () => {
                const items = [...playlistDraft]
                if (!items.length) {
                    if (!playlistState.items.length) { closePlaylistModal(); return }
                    if (!confirm('Clear the playlist?')) return
                }
                saveStoredPlaylist(items)
                closePlaylistModal()
                await activatePlaylist(items)
            }

            const clearPlaylistModal = () => {
                playlistDraft = []
                deactivatePlaylist()
                closePlaylistModal()
            }

            // --- Draft manipulation ---
            const getDraftIndex = (item) => {
                return playlistDraft.findIndex((d) => {
                    if (d.kind !== item.kind) return false
                    if (d.kind === 'preset') return d.src === item.src
                    return d.fileId === item.fileId
                })
            }

            const toggleDraftItem = (item) => {
                const idx = getDraftIndex(item)
                if (idx >= 0) {
                    playlistDraft.splice(idx, 1)
                } else {
                    playlistDraft.push({ ...item })
                }
            }

            // Track object URLs created for the grid so we can revoke them on re-render
            let _gridObjectUrls = []

            const revokeGridObjectUrls = () => {
                _gridObjectUrls.forEach((u) => {
                    try { URL.revokeObjectURL(u) } catch { /* ignore */ }
                })
                _gridObjectUrls = []
            }

            // --- Render grid ---
            const renderPlaylistGrid = async () => {
                const grid = id('playlist-grid')
                if (!grid) return

                // Clean up any URLs from a previous render
                revokeGridObjectUrls()

                const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

                // Load user files from IndexedDB
                let userFiles = []
                try {
                    userFiles = await dbGetAll()
                    userFiles.sort((a, b) => (a.addedAt || 0) - (b.addedAt || 0))
                } catch { /* ignore */ }

                grid.replaceChildren()

                // Render preset cards (skip hidden ones)
                const hiddenPresets = getHiddenPresets()
                backgroundVideoPresets.forEach((preset) => {
                    if (hiddenPresets.includes(preset.src)) return
                    const item = { kind: 'preset', src: preset.src, name: preset.title }
                    const draftIdx = getDraftIndex(item)
                    const selected = draftIdx >= 0

                    const card = makeVideoCard({
                        src: preset.src,
                        name: preset.title,
                        selected,
                        orderNum: selected ? draftIdx + 1 : null,
                        isUserFile: true,
                        reducedMotion,
                        onClick: () => {
                            toggleDraftItem(item)
                            renderPlaylistGrid()
                        },
                        onDelete: () => {
                            // Hide preset (not actually delete since bundled in extension)
                            if (!confirm(`Hide "${preset.title}" from the list? You can restore hidden presets from the footer.`)) return
                            // Remove from draft
                            const idx = getDraftIndex(item)
                            if (idx >= 0) playlistDraft.splice(idx, 1)
                            // Remove from active playlist if present
                            const activeIdx = playlistState.items.findIndex(
                                (s) => s.kind === 'preset' && s.src === preset.src
                            )
                            if (activeIdx >= 0) {
                                playlistState.items.splice(activeIdx, 1)
                                playlistState.urls.splice(activeIdx, 1)
                                if (!playlistState.items.length) {
                                    deactivatePlaylist()
                                } else {
                                    if (playlistState.index >= playlistState.items.length) {
                                        playlistState.index = 0
                                    }
                                    saveStoredPlaylist(playlistState.items)
                                    updatePlaylistBadge()
                                }
                            }
                            hidePreset(preset.src)
                            renderPlaylistGrid()
                            updateRestoreHiddenButton()
                        }
                    })
                    grid.appendChild(card)
                })

                // Render user file cards
                userFiles.forEach((record) => {
                    if (!(record.blob instanceof Blob)) return
                    const item = { kind: 'file', fileId: record.id, name: record.name }
                    const draftIdx = getDraftIndex(item)
                    const selected = draftIdx >= 0

                    const objUrl = URL.createObjectURL(record.blob)
                    _gridObjectUrls.push(objUrl)

                    const card = makeVideoCard({
                        src: objUrl,
                        name: record.name,
                        selected,
                        orderNum: selected ? draftIdx + 1 : null,
                        isUserFile: true,
                        reducedMotion,
                        onClick: () => {
                            toggleDraftItem(item)
                            renderPlaylistGrid()
                        },
                        onDelete: async () => {
                            // Remove from draft if present
                            const idx = getDraftIndex(item)
                            if (idx >= 0) playlistDraft.splice(idx, 1)
                            // Remove from playlist state if active
                            const activeIdx = playlistState.items.findIndex(
                                (s) => s.kind === 'file' && s.fileId === record.id
                            )
                            if (activeIdx >= 0) {
                                const revokedUrl = playlistState.urls[activeIdx]
                                const wasCurrentlyPlaying = activeIdx === playlistState.index
                                playlistState.items.splice(activeIdx, 1)
                                playlistState.urls.splice(activeIdx, 1)
                                // Revoke the specific object URL
                                try { URL.revokeObjectURL(revokedUrl) } catch { /* ignore */ }
                                const idx = playlistState.objectUrls.indexOf(revokedUrl)
                                if (idx >= 0) playlistState.objectUrls.splice(idx, 1)

                                if (!playlistState.items.length) {
                                    deactivatePlaylist()
                                } else {
                                    if (playlistState.index >= playlistState.items.length) {
                                        playlistState.index = 0
                                    }
                                    saveStoredPlaylist(playlistState.items)
                                    // If the deleted item was currently playing, advance
                                    if (wasCurrentlyPlaying) {
                                        playlistState.index = activeIdx % playlistState.items.length
                                        const bg = id('bg')
                                        bg.src = playlistState.urls[playlistState.index]
                                        bg.load()
                                        bg.play().catch(() => {})
                                        armStallWatchdog()
                                    }
                                    updatePlaylistBadge()
                                }
                            }
                            // Delete from IndexedDB
                            await dbDelete(record.id).catch(() => {})
                            renderPlaylistGrid()
                        }
                    })
                    grid.appendChild(card)
                })

                // Add from device tile
                const addWrapper = document.createElement('div')
                addWrapper.className = 'pv-add-wrapper'

                const addTile = document.createElement('button')
                addTile.type = 'button'
                addTile.className = 'pv-add-tile'
                addTile.setAttribute('aria-label', 'Add video from device')
                addTile.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    Add from device
                `
                addTile.addEventListener('click', () => handleAddFromDevice(addTile))

                addWrapper.appendChild(addTile)
                grid.appendChild(addWrapper)
            }

            const makeVideoCard = ({ src, name, selected, orderNum, isUserFile, reducedMotion, onClick, onDelete }) => {
                const card = document.createElement('button')
                card.type = 'button'
                card.className = 'pv-card'
                card.setAttribute('aria-pressed', selected ? 'true' : 'false')

                const preview = document.createElement('video')
                preview.className = 'pv-card-preview'
                preview.muted = true
                preview.preload = 'metadata'
                preview.setAttribute('aria-hidden', 'true')
                preview.setAttribute('tabindex', '-1')
                preview.src = src

                if (!reducedMotion) {
                    card.addEventListener('mouseenter', () => { preview.play().catch(() => {}) })
                    card.addEventListener('mouseleave', () => { preview.pause(); preview.currentTime = 0 })
                    card.addEventListener('focus', () => { preview.play().catch(() => {}) })
                    card.addEventListener('blur', () => { preview.pause(); preview.currentTime = 0 })
                }

                const label = document.createElement('div')
                label.className = 'pv-card-label'
                label.textContent = name

                card.appendChild(preview)
                card.appendChild(label)

                if (orderNum !== null && orderNum !== undefined) {
                    const badge = document.createElement('div')
                    badge.className = 'pv-order-badge'
                    badge.setAttribute('aria-label', `Position ${orderNum}`)
                    badge.textContent = String(orderNum)
                    card.appendChild(badge)
                }

                if (isUserFile && onDelete) {
                    const delBtn = document.createElement('button')
                    delBtn.type = 'button'
                    delBtn.className = 'pv-delete-btn'
                    delBtn.setAttribute('aria-label', `Delete ${name}`)
                    delBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
                    delBtn.addEventListener('click', (e) => {
                        e.stopPropagation()
                        onDelete()
                    })
                    card.appendChild(delBtn)
                }

                card.addEventListener('click', (e) => {
                    // Ignore if the delete button was clicked
                    if (e.target.closest('.pv-delete-btn')) return
                    onClick()
                })

                return card
            }

            // --- File picker ---
            const handleAddFromDevice = (addTile) => {
                const input = document.createElement('input')
                input.type = 'file'
                input.accept = 'video/*'
                input.multiple = true
                input.addEventListener('change', async () => {
                    const files = Array.from(input.files || [])
                    if (!files.length) return

                    // Show loading state
                    if (addTile) {
                        addTile.disabled = true
                        addTile.textContent = 'Adding…'
                    }

                    try {
                        for (const file of files) {
                            const record = {
                                id: generateUUID(),
                                name: file.name.replace(/\.[^.]+$/, '') || file.name,
                                type: file.type,
                                blob: file,
                                addedAt: Date.now()
                            }
                            try {
                                await dbPut(record) // let quota errors propagate
                            } catch (err) {
                                alert(`Failed to save "${record.name}": ${err?.message ?? err}`)
                            }
                        }
                    } finally {
                        if (addTile) {
                            addTile.disabled = false
                            addTile.innerHTML = `
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                                Add from device
                            `
                        }
                    }

                    await renderPlaylistGrid()
                })
                input.click()
            }

            // --- Focus trap for playlist modal ---
            const trapPlaylistModalFocus = (event) => {
                if (!playlistModalOpen) return
                const modal = id('playlist-modal')
                if (!modal) return
                const focusable = Array.from(
                    modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
                ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
                if (!focusable.length) return
                const first = focusable[0]
                const last = focusable[focusable.length - 1]
                if (event.key === 'Tab') {
                    if (event.shiftKey) {
                        if (document.activeElement === first) {
                            event.preventDefault()
                            last.focus()
                        }
                    } else {
                        if (document.activeElement === last) {
                            event.preventDefault()
                            first.focus()
                        }
                    }
                }
            }

            // --- Setup playlist modal wiring ---
            const updateRestoreHiddenButton = () => {
                const btn = id('pl-btn-restore-hidden')
                if (!btn) return
                btn.hidden = getHiddenPresets().length === 0
            }

            const setupPlaylistModal = () => {
                const launcher = id('playlist-launcher')
                const modal = id('playlist-modal')

                if (launcher) {
                    launcher.addEventListener('click', () => openPlaylistModal())
                }

                if (modal) {
                    modal.querySelector('.playlist-close').addEventListener('click', () => closePlaylistModal())

                    id('pl-btn-apply').addEventListener('click', () => applyPlaylistModal())
                    id('pl-btn-cancel').addEventListener('click', () => closePlaylistModal())
                    id('pl-btn-clear').addEventListener('click', () => clearPlaylistModal())

                    const restoreBtn = id('pl-btn-restore-hidden')
                    if (restoreBtn) {
                        restoreBtn.addEventListener('click', () => {
                            restoreHiddenPresets()
                            renderPlaylistGrid()
                            updateRestoreHiddenButton()
                        })
                    }

                    // Backdrop click closes
                    modal.addEventListener('click', (e) => {
                        if (e.target === modal) closePlaylistModal()
                    })
                }
            }

            // --- Hook into existing video preset dropdown to handle "Playlist active" case ---
            const patchVideoPresetDropdown = () => {
                const videoPreset = id('video-preset')
                if (!videoPreset) return

                // Intercept change event in capture phase to ask user when playlist is active.
                // If the user cancels, we stop propagation so the existing bubble listener
                // doesn't act on the reverted (bogus) value.
                videoPreset.addEventListener('change', (e) => {
                    if (videoPreset.value === '__playlist__') return
                    if (!videoPreset.value) return
                    if (playlistState.items.length === 0) return

                    // Playlist is active and user picked a preset — confirm
                    const ok = window.confirm('Replace the active playlist with a single video?')
                    if (!ok) {
                        // Revert selection and prevent bubble listener from firing
                        videoPreset.value = '__playlist__'
                        e.stopImmediatePropagation()
                        return
                    }
                    // Deactivate playlist; bubble-phase listener will apply the chosen source
                    deactivatePlaylist()
                }, true) // capture so it runs before the existing bubble listener
            }

            // --- Hook export to note about IndexedDB files ---
            const setupPlaylistExportNote = () => {
                const exportBtn = id('settings-export')
                if (!exportBtn) return
                exportBtn.addEventListener('click', () => {
                    // Show unconditionally before download so user sees it first
                    window.alert(
                        'Note: User-uploaded videos are stored locally on this device and are not included in the export file.'
                    )
                }, true) // capture phase, runs before the existing bubble listener which triggers download
            }
