# Vlog IT - Voicu Eduard-Alexandru

Am realizat acest proiect pentru proba IT folosind React cu Vite pentru frontend, iar backend ul l-am facut in Node.js cu Express si MongoDB

## Cum se porneste

Trebuie sa ai Node si un MongoDB (eu am folosit unul in cloud). Instaleiz pachetele in ambele foldere:

```
cd backend
npm install
cd ../frontend
npm install
```

In `backend` creezi un fisier `.env` (exemplu in `.env.example`) cu:

```
MONGO_URL=
JWT_SECRET=
CLIENT_URL=http://localhost:5173
```

La `JWT_SECRET` pui orice text lung. Apoi pornseti backend-ul si frontend-ul in doua terminale separate:

```
cd backend
npm start
```

```
cd frontend
npm run dev
```

Backend-ul merge pe portul 2005, iar frontend-ul pe 5173 (cel implicit de pe Vite, nu l-am modificat), deci aplicatia se deschide la `http://localhost:5173`. Pozele si videourile urcate de utilizatori se salveaza in `backend/uploads`

Pentru date de test, din folderul `backend` se poate rula `npm run seed`, care adauga un utilizator de test (`test@vlogit.ro`, parola `test123`) si cateva vloguir. Pentru un cont de admin, dupa ce ti-ai facut cont rulezi `node makeadmin.js emailul-tau`

## Ce am facut

Cerinte de baza:
- Header cu linkurile de navigare, care se schimba dupa cum esti logat (Profil si Logout in loc de Login si Register)
- Footer cu linkruile catre retelele sociale
- Inregistrare (aici am adaugat si ca la telefon sa poti introduce doar cifre)
- Login, cu JWT salvat in localStorage
- Pagina de profil, vizibila doar pentru utilizatorii logati, cu datele contului si vlogurile utilizatorului
- Postare de vlog nou, intr-un popup, cu mesaj de confirmare sau de eroare
- Pagina cu toate vlogurile si popup cu vlogul complet
- Leaderboard cu top 3 vloguri dupa like-uri
- Like si unlike, cu numarul de like-uri salvat in baza de date
- Filtarre dupa taguri, cu cautare de taguri, selectie multipla si stergerea filtrelor
- Site ul sa fie responsive dpdv al fe

Bonusuri:
- Forgot password
- Editare si stergere la vlogurile proprii
- Stergere de catre admin la orice vlog
- Upload de poza la vlog, cu drag and drop
- Upload de video la vlog, cu drag and drop, care se poate reda in popup

Altele:
- La like, testoasa e gri cand nu ai dat like si colorata cand ai dat. Am ales sa fac asa pentru ca in cerinta probei se spunea de like si nelike ca sa zic asa si nu am observat in Figma un alt element in afara de testoasa colorata

## Cum am facut in cod

La login backend-ul creeaza un JWT care tine 7 zile. Frontend-ul il salveaza in localStorage si il trimite in headerlu `Authorization` la fiecare cerere, totuldin fisierul `api.js`. La inceput trimiteam doar id-ul utilizatorului intr-un header, dar am inteles ca asa oricine poate trimite id-ul altcuiva, de aia am trecut pe JWT. Parolele sunt salvate cu hash, cu bcryptjs

Pentru upload am folosit multer. Backend-ul accepta doar poze si video, cu limita de 100 MB,iar fisierele sunt servite de pe `/uploads`. In fe trimit un `FormData` in loc de JSON

La forgot password, backend-ul genereaza un token cu `crypto`, il salveaza in baza de date si il face valabil 15 minute, iar apoi pagina `/reset-password/:token` seteaza parola noua. Nu am facut trimitere de email, deci link-ul de resetare apare in consola serverului si trebuie sa copiezi linkul si sa il introduci in browser pentru a intra pe pagina de reset password

In frontend fiecare pagina si componenta are folderul ei, cu .jsx si .css. Popup-urile folosesc o componenta comuna. Regulile pentru desktop sunt intr-un `@media (min-width: 1201px)` la finalul fisierelor css, ca sa nu stric tableta si telefonul. Am lucrat cu doua branch-uri, `fe` si `be`, pe care le-am unit in `main` la final

## Ce am invatat si unde m-am blocat

Cand am inceput nu stiam foarte multe din React, CSS si Node. Am invatat cum se leaga frontend-ul de backend, cum merge o autentificare cu token, cum se trimit fisiere la server si cum se lucreaza cu branch uri in git

M-am blocat la mai multe lucruri. La upload nu intelegeam de ce merge poza dar nu merge videoul, iar problema era ca serverul astepta un singur camp de fisier. JWT-ul mi-a luat mult sa il inteleg, mai ales de ce token-ul trebuie pus in header si cum verifica serverlu.

In general, la partea de frontend au fost mai multe probleme, modificam mereu css ul, nu arata ca in figma, apoi modifcam iar si tot asa si am incercat intr un final sa il fac fe destul de aproape de designul din Figma

Tot asa, la CSS, fundalul care ramane fix la scroll nu mergea din cauza unui `overflow: hidden` si la unele elemente aveam cativa pixeli diferenta fata de Figma fara sa gasessc de ce. La git s-a stricat un fisier din `.git` si nu mai puteam face commit, plus ca mi s-a intamplat de vreo 2-3 ori parca, cam asa ceva, sa fiu pe branchul gresit si am incercat totusi sa fie cat mai ordonat posibil.

Un lucru pe care l-am invatat e ca merita sa mergi pas cu pas. Cand ceva nu mergea, am luat fiecare parte pe rand (frontend, cerere, backend, baza de date) pana am gasit unde se strica. La JWT, multer si git am intampinat tot asa probleme.

## Parere despre proba

Chiar mi-a placut sa fac proba asta. Pe langa partea de cod, am vazut cum se lucreaza cel mai rpobabil in departament: repository pe GitHub, commit-uri dese, branch-uri separate pentru frontend si backend, workshopuri si un mentor la care poti sa ceri ajutor si care te ajuta mereu. Asa mi-am dat seama cat de multa munca e in spatele multor evenimente LSAC si nu numai, pentru ca o aplicatie care pare simpla are in spate mult mai multe lucruri decat se vad

Am invatat si ca e important sa iti organizezi timpul. Am impartit proba in pasi mici (pagini, like, upload, forgot password, JWT) si am facut cate un commit pentru fiecare, ca sa pot sa vad ce am terminat si sa nu ma pierd in modificari

P.S.: Abia astept sa mai iesim la o bere, mai ales cu Pianistul
