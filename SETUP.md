# Nexora सेटअप (एकदाच करायचा)

## १. Firebase Console (प्रोजेक्ट: nexora-d43be)

1. **Authentication → Sign-in method**: `Google` आणि `Email/Password` दोन्ही **Enable** करा.
2. **Authentication → Settings → Authorized domains**: `dhannjayuphade.github.io` जोडा.
3. **Firestore Database → Rules**: जुने rules काढा, `firestore.rules` मधला सर्व मजकूर पेस्ट करा आणि **Publish** दाबा.

## २. GitHub

1. `my-app-store` रेपोमध्ये **Add file → Upload files**.
2. या सर्व फाइल्स अपलोड करा: `index.html`, `admin.html`, `common.js`, `firestore.rules`, `README.md`, `SETUP.md`.
3. **Commit changes** दाबा.
4. **Settings → Pages**: Deploy from a branch → `main` → `/ (root)` → Save.

Rules आणि फाइल्स एकाच वेळी बदला. नवीन फाइल्स जुन्या rules सोबत चालत नाहीत.

## ३. पहिली चाचणी

1. `admin.html` उघडा आणि `dhannjayuphade5@gmail.com` ने लॉगिन करा.
2. **Add demo app** दाबा. खऱ्या अ‍ॅपसाठी **Edit** मध्ये APK लिंक, लोगो आणि स्क्रीनशॉट टाका.
3. जुनी अ‍ॅप्स "Old app" म्हणून दिसतील. लिंक तपासून **Move to new store**, नंतर **Make visible** दाबा.
4. दुसऱ्या Google खात्याने `index.html` उघडा: Install → Review.
5. अ‍ॅडमिनमध्ये **Publish update** दाबा. स्टोअरमध्ये **Update** बटण येईल आणि अपडेट केल्यावर पॉइंट मिळतील.
6. **Upload** टॅबमधून अर्ज पाठवा आणि अ‍ॅडमिनमध्ये Accept / Reject करून पाहा.

## APK कुठे ठेवायची?

साइट APK फाइल साठवत नाही, फक्त लिंक साठवते. GitHub रेपोमध्ये **Releases → Draft a new release** मधून APK जोडा आणि तिची लिंक अ‍ॅडमिन फॉर्ममध्ये टाका.

## पॉइंट्स बदलायचे असल्यास

Install = 20 (फक्त free अ‍ॅप, प्रत्येक अ‍ॅपसाठी एकदाच), Invite = 50, Update = 10. `common.js` आणि `firestore.rules` दोन्हीकडे सारखा बदल करा. अ‍ॅप किती पॉइंटचं आहे ते अ‍ॅडमिन फॉर्ममध्ये ठरवा.

## मर्यादा

- वेबसाइटला फोनमध्ये अ‍ॅप खरंच इन्स्टॉल/अपडेट झालं का ते कळत नाही. वापरकर्त्याने Install/Update बटण दाबल्याची नोंद होते.
- अपडेट वापरकर्त्याला स्वतः APK उघडून करावं लागतं.
- पॉइंटने अनलॉक होणाऱ्या अ‍ॅपची लिंक एकदा मिळाल्यावर वापरकर्ता ती इतरांना पाठवू शकतो.
- कोणी खोटी खाती बनवून invite पॉइंट मिळवू शकतो.
- रेटिंगसाठी १००० रिव्ह्यूपर्यंत लोड होतात, आणि Activity मध्ये शेवटच्या ३०० नोंदी दिसतात. स्टोअर मोठं झाल्यावर server code लागेल.
