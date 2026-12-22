/* Daftar — carnet de commandes pour vendeuses à domicile (Jordanie)
   Application web installable, données dans Supabase. */
(function () {
"use strict";

/* ------------------------------------------------------------------ textes */
const T = {
  fr: {
    brand:"Votre boutique en ligne", pending:"En attente", shipping:"En livraison", delivered:"Reçue",
    costLbl:"Prix d’achat (coût)", costHint:"Privé : jamais visible par les clientes. Sert à calculer votre marge et votre bénéfice.", marginLbl:"Marge", dProfit:"Bénéfice brut", dCost:"Coût d’achat", dMargin:"Taux de marge", dProdSales:"Ventes produits (hors livraison)", dTopProfit:"Produits les plus rentables", dNoCost:"produit(s) sans prix d’achat : bénéfice incomplet.", dAddCost:"Compléter", dProfitHint:"Bénéfice = ventes des produits livrés − leur prix d’achat. Les frais de livraison ne sont pas comptés.", prSec:"Codes promo et réductions", prFree:"Livraison offerte dès (JOD)", prFreeHint:"Laissez vide pour désactiver. Ex. : 20 → livraison gratuite pour toute commande de 20 JOD ou plus.", prNew:"+ Nouveau code", prCode:"Code", prKind:"Type", kPercent:"% de réduction", kAmount:"Montant fixe (JOD)", kFree:"Livraison offerte", prValue:"Valeur", prMin:"Minimum de commande (JOD)", prEnds:"Valable jusqu’au", prMax:"Utilisations max", prUsed:"utilisé", prOn:"Activer", prOff:"Désactiver", prSaved:"Code enregistré", prDupe:"Ce code existe déjà.", prBadCode:"Code : 3 à 20 lettres ou chiffres, sans espace (ex. RAMADAN10).", prNone:"Aucun code pour l’instant.", prUnlimited:"illimité", pubPromo:"Code promo", pubApply:"Appliquer", pubRemove:"Retirer", pubDiscount:"Remise", pubPromoBad:"Code invalide.", pubPromoExpired:"Ce code a expiré.", pubPromoUsed:"Ce code n’est plus disponible.", pubPromoMin:"Ce code est valable dès", pubFreeFrom:"🎁 Livraison offerte dès", pubFreeLeft:"Plus que", pubFreeLeft2:"pour la livraison offerte", pubFreeOk:"🎁 Livraison offerte !", dDiscounts:"dont remises", trkNotFound:"Commande introuvable. Vérifiez le lien.", trkS1:"Commande reçue", trkS2:"En livraison", trkS3:"Livrée", trkS3r:"Non livrée", trkH1:"Votre commande est en préparation", trkH2:"Votre commande est en route 🚚", trkH3:"Votre commande est livrée ✓", trkH3r:"Commande non livrée", trkContact:"Contacter la boutique", trkShop:"Voir la boutique", trkAuto:"Cette page se met à jour automatiquement.", trkLink:"Lien de suivi de votre commande", trkOpen:"Suivre ma commande", trkSave:"Gardez ce lien pour suivre votre commande à tout moment.", trkMine:"Mes commandes", trkCopy:"🔗 Lien de suivi", trkCopied:"Lien de suivi copié", catLbl:"Catégorie", catPh:"ex. Gâteaux, Pyjamas, Enfants…", catHint:"Les produits de la même catégorie sont regroupés dans votre boutique.", catAll:"Tout", catOther:"Autres", pubSearch:"Rechercher un produit…", pubNoMatch:"Aucun produit ne correspond.", rcTitle:"Reçu", rcTo:"Cliente", rcUnit:"Prix unit.", rcSub:"Sous-total", rcPaid:"PAYÉ", rcToPay:"À PAYER", rcThanks:"Merci pour votre commande !", rcBtn:"🧾 Reçu", rcBtnPub:"🧾 Télécharger le reçu (PDF)", tmSec:"Équipe", tmHint:"Invitez une personne (sœur, associée…) par son e-mail. Elle crée un compte Daftar avec cet e-mail et accède aux commandes, clients, produits, stock et livreurs. Seule vous pouvez modifier les paramètres, l’abonnement et l’équipe.", tmEmail:"E-mail de la personne", tmAdd:"Inviter", tmJoined:"A rejoint ✓", tmWaiting:"Invitation en attente", tmRemove:"Retirer", tmRemoveQ:"Retirer cette personne ? Elle perdra l’accès immédiatement.", tmNone:"Personne dans l’équipe pour l’instant.", tmAdded:"Invitation enregistrée", tmBadEmail:"E-mail invalide.", tmDup:"Cette personne est déjà invitée.", tmSelf:"C’est votre propre e-mail.", tmShare:"Envoyer l’invitation", tmMsg:"Bonjour ! Je t’ai ajoutée à l’équipe de ma boutique sur Daftar. Crée ton compte avec cet e-mail :", tmStaffOf:"Membre de l’équipe", tmStaffNote:"Vous faites partie de l’équipe de cette boutique. Les paramètres de la boutique sont gérés par sa propriétaire.", tmConflict:"Une invitation existe pour votre e-mail, mais votre compte a déjà sa propre boutique.", imBtn:"📥 Importer (Excel)", imTitle:"Importer des produits depuis Excel", imIntro:"Ajoutez ou mettez à jour tout votre catalogue d’un coup à partir d’un fichier Excel (.xlsx) ou CSV. Les produits qui existent déjà (même nom) sont mis à jour.", imCols:"Colonnes reconnues :", imColsList:"Article/Nom (obligatoire), Prix, Prix d’achat, Catégorie ou Famille, Description, Frais de livraison, Disponible, Référence, Couleur/Goût, Taille, QT achetée (ou QT en stock). Les noms de colonnes en arabe sont aussi reconnus.", imTemplate:"Télécharger le modèle", imPick:"Choisir le fichier", imProducts:"produits trouvés", imNew:"nouveaux", imUpd:"mis à jour", imStock:"lignes de stock", imSkipped:"lignes ignorées", imNoPrice:"nouveau(x) produit(s) sans prix : ils seront créés masqués, ajoutez le prix avant de les afficher.", imErrRows:"Lignes sans nom de produit :", imUpdShort:"Mise à jour", imNewShort:"Nouveau", imOther:"Autre fichier", imGo:"Importer", imRunning:"Import en cours…", imDone:"Import terminé", imFailed:"élément(s) n’ont pas pu être importés.", imEmpty:"Aucun produit trouvé dans ce fichier.", imNoHeader:"Colonne « Article » ou « Nom » introuvable. Utilisez le modèle.", imReadErr:"Impossible de lire ce fichier. Enregistrez-le en .xlsx ou .csv.", stTabList:"📦 Stock", stTabMoves:"🕘 Historique", stKPhys:"Physique (à la maison)", stKVal:"Valeur du stock (achat)", stKSale:"Valeur de vente", stNoCost:"article(s) sans prix d’achat : leur valeur n’est pas comptée.", stLowHint2:"Physique = ce qui est chez vous (disponible + réservé). Réservée = commandes en attente : elle devient « vendue » à la confirmation et revient en stock si la commande est refusée. Cliquez « Stock faible » ou « Épuisés » pour filtrer.", stShowAll:"Tout afficher", stNoMatch:"Aucun article ne correspond.", stLost:"Perdu/abîmé", stPhys:"Physique", stPhysHint:"Ce qui est chez vous = achetée ± corrections − vendue − perdue", stAlertS:"Seuil", stAdjCol:"Corrections d’inventaire", stAvailS:"disponible", stSoldS:"Vendue", stInS:"Achetée", stAdj:"Ajuster", mvPurchase:"Achat reçu", mvReturn:"Retour client", mvLoss:"Abîmé / perdu", mvCount:"Correction d’inventaire", adjCounted:"Quantité comptée (physique, chez vous)", adjQtyIn:"Quantité reçue", adjQtyRet:"Quantité retournée", adjQtyLoss:"Quantité abîmée ou perdue", adjWhy:"Motif", adjHPurchase:"Marchandise achetée et reçue : la quantité s’ajoute au stock.", adjHReturn:"Un article livré revient chez vous en bon état : il est retiré des ventes et remis en stock.", adjHLoss:"Article cassé, abîmé, périmé ou perdu : il sort du stock sans être vendu.", adjHCount:"Vous avez compté vos pièces : écrivez le nombre réel, Daftar calcule l’écart tout seul.", adjNote:"Commentaire", adjNPurchase:"ex. fournisseur, facture n°…", adjNReturn:"ex. commande #120, taille trop petite", adjNLoss:"ex. tombé, date dépassée", adjNCount:"ex. inventaire de fin de mois", stHistItem:"🕘 Historique", adjErrQty:"Écrivez une quantité valable.", adjErrRet:"Impossible : quantité vendue actuelle", adjErrLoss:"Impossible : quantité physique actuelle", mvOrder:"Commande", mvReserved:"réservée", mvSold:"vendue (confirmée)", mvOrderDel:"supprimée → retour en stock", mvBack:"refusée → retour en stock", mvInitial:"Stock initial", mvEdit:"Modification", mvDelete:"Ligne supprimée", mvAuto:"Automatique", mvSystem:"—", mvSearch:"Rechercher article, commande, commentaire…", mvAll:"Tous les mouvements", mvOrders:"Commandes", mvDate:"Date", mvAfter:"Physique après", mvWhy:"Motif", mvBy:"Par", mvHint:"Chaque changement de stock est enregistré ici : commandes, achats, retours, pertes et inventaires.", mvNoTable:"L’historique n’est pas encore activé : exécutez la mise à jour SQL v22 dans Supabase.", mvEmpty:"Aucun mouvement pour l’instant.", stAlertLbl:"Seuil d’alerte (stock faible)", stEditQtyHint:"Pour changer les quantités, utilisez « Ajuster » : chaque mouvement est ainsi gardé dans l’historique avec son motif.", stAlertHint:"Alerte « stock faible » quand le disponible descend à ce nombre ou moins.", ofVariant:"Choisir", ofVarNeed:"Choisissez la variante pour", ofVarShort:"Stock insuffisant pour", ofLeft:"dispo", navMenu:"Menu principal", navHome:"Accueil", navMore:"Plus", hMorning:"Bonjour", hEvening:"Bonsoir", hSalesToday:"Ventes du jour (reçues)", hDelivered:"commande(s) reçue(s)", hNewToday:"Nouvelles aujourd’hui", hMonth:"Ventes du mois", hSeeDash:"Voir le tableau de bord →", hToDo:"À traiter", hSeeAll:"Voir toutes les commandes", hAllDone:"Tout est traité 👏 Aucune commande en attente.", hNoOrders:"Pas encore de commande. Partagez le lien de votre boutique ci-dessous !", hStock:"Alertes de stock", hStockGo:"Voir le stock", hSetup:"Bien démarrer avec Daftar", hGo:"Faire", gsProduct:"Ajouter votre premier produit", gsLogo:"Mettre le logo de la boutique", gsDelivery:"Régler la livraison (frais ou modes)", gsOrder:"Recevoir votre première commande", mDash:"Ventes, bénéfice, meilleurs produits", mCust:"client(s)", mDrv:"livreur(s)", mSpace:"Boutique, livraison, promos, équipe, abonnement", mAdmin:"Gestion des abonnées", oBack:"Commandes", oMore:"Plus d’actions", oCustomer:"Client", oCall:"Appeler", oItems:"Articles", oPayDel:"Paiement et livraison", eOrdersT:"Aucune commande pour l’instant", eNoMatchT:"Aucun résultat", eNoMatchX:"Essayez un autre mot ou un autre filtre.", eClear:"Effacer les filtres", eNewOrder:"Nouvelle commande", eShareLink:"Copier le lien de la boutique", eProdT:"Votre catalogue est vide", eCustT:"Pas encore de clients", eDrvT:"Aucun livreur", eStockT:"Le stock est vide", eMovesT:"Historique vide", pSearch:"Rechercher un produit…", refreshed:"Actualisé ✓", offline:"Hors connexion — vérifiez internet avant d’enregistrer", dMoreCash:"Encaissement et suivi", dMoreCost:"Coûts et bénéfice", dChartEmpty:"Pas encore de ventes reçues sur cette période.", dNew:"nouveau", eOrdersX:"Ajoutez une commande reçue par téléphone ou WhatsApp, ou partagez le lien de votre boutique pour recevoir des commandes en ligne.", pubSlogan:"Commandez en un clic", kQ:"Quel est votre type d’activité ?", kHome:"Vendeuse à domicile / boutique individuelle", kHomeX:"Vous vendez depuis la maison sur Instagram, Facebook ou WhatsApp : commencez tout de suite avec Daftar.", kBiz:"Entreprise, magasin ou restaurant", kBizX:"Commerce avec local, équipe ou plusieurs branches : inscrivez-vous à Daftar Matjari, bientôt disponible.", kChange:"Changer", kBack:"Retour", wlTitle:"Daftar Matjari arrive bientôt 🚀", wlIntro:"La version pour les entreprises : menu ou catalogue, clients fidèles, plusieurs branches et une application pour vos clients. Laissez vos coordonnées, nous vous contactons dès le lancement.", wlBiz:"Nom de l’entreprise", wlAct:"Activité", wlCity:"Ville", wlOwner:"Votre nom", wlPhone:"Téléphone / WhatsApp", wlBranches:"Nombre de branches", wlBranchesS:"branches", wlNote:"Votre besoin", wlNotePh:"ex. commandes à emporter, livraison, carte de fidélité…", wlSend:"Rejoindre la liste d’attente", wlThanks:"Merci, c’est noté !", wlThanksX:"Vous êtes sur la liste d’attente de Daftar Matjari. Nous vous contacterons sur WhatsApp dès le lancement. En attendant, vous pouvez essayer Daftar gratuitement.", wlTry:"Essayer Daftar en attendant", wlErrBiz:"Écrivez le nom de l’entreprise.", wlErrPhone:"Numéro de téléphone incorrect.", wlErrEmail:"Adresse e-mail incorrecte.", act_shop:"Magasin / boutique", act_restaurant:"Restaurant", act_cafe:"Café / pâtisserie", act_supermarket:"Supermarché / épicerie", act_beauty:"Beauté / salon", act_pharmacy:"Pharmacie / parapharmacie", act_other:"Autre", aWait:"Liste d’attente", wl_new:"Nouveau", wl_contacted:"Contacté", wl_converted:"Client", wl_refused:"Pas intéressé", wlDelQ:"Supprimer cette inscription ?", wlEmpty:"Aucune entreprise inscrite pour l’instant.", wlNoTable:"La liste d’attente n’est pas encore activée : exécutez la mise à jour SQL v23 dans Supabase.", wlAdminHint:"Entreprises intéressées par Daftar Matjari. Contactez-les sur WhatsApp au lancement.", pubDeliv:"Livraison", pubFrom2:"dès", pubCodOk:"Paiement à la livraison", pubCliqOk:"CliQ / portefeuille accepté", pubProductsN:"produits", pubShare:"Partager", pubNew:"Nouveau", pubPromoB:"Promos", pubCatalog:"Notre catalogue", pubShareProd:"Partager ce produit sur WhatsApp", pubInCart:"dans le panier", pubAdd:"Ajouter au panier", pubSeeCart:"Voir le panier →", pubAdded:"Ajouté au panier ✓", copied:"Lien copié ✓", vitSec:"Ma vitrine (mini-site)", vitHint:"C’est la page que voient vos clientes quand elles ouvrent votre lien : mettez une belle couverture, une présentation et votre couleur.", vitCoverPick:"Ajouter une couverture", vitCoverChange:"Changer la couverture", vitCoverHint:"Conseil : une photo large de vos produits (format paysage).", vitAbout:"Présentation (À propos)", vitAboutPh:"ex. Gâteaux faits maison avec amour à Amman 🍰 Commandez 24 h à l’avance.", vitColor:"Couleur de la vitrine", vitSee:"Voir ma vitrine", vitSaved:"Vitrine enregistrée ✓", prMore:"Autres photos", prMoreHint:"Jusqu’à 5 photos en plus : elles s’affichent en galerie sur la vitrine.", prCompare:"Ancien prix (barré)", prCompareHint:"Pour une promo : écrivez l’ancien prix, plus élevé. La vitrine affiche le prix barré et le badge −%.", lpKicker:"Fait pour les vendeuses à domicile en Jordanie", lpH1a:"VENDEZ PLUS.", lpH1b:"SANS STRESS.", lpSub:"Votre vitrine en ligne, vos commandes, votre stock et vos livraisons — dans une seule application simple, en arabe, en anglais et en français.", lpTrial:"{d} jours gratuits, puis", lpPerMonth:"par mois.", lpEmail:"Votre adresse e-mail", lpStart:"Commencer gratuitement", lpNoCard:"Sans carte bancaire. Prêt en 5 minutes.", lpF1:"Nouvelle commande !", lpF2:"Ventes du mois", lpF3:"En livraison", lpWhoT:"Pour toutes celles qui vendent depuis la maison", lpW1:"🍰 Gâteaux & sucreries", lpW2:"👗 Vêtements & abayas", lpW3:"💄 Beauté & parfums", lpW4:"💍 Accessoires & bijoux", lpW5:"🧶 Fait main & déco", lpW6:"🐦 Animaux & plus", lpHowT:"Comment ça marche ?", lpS1:"Créez votre vitrine", lpSx1:"Ajoutez vos produits avec photos, prix et options. Choisissez votre couleur.", lpS2:"Partagez votre lien", lpSx2:"Dans votre bio Instagram, sur Facebook et WhatsApp.", lpS3:"Recevez les commandes", lpSx3:"Les clientes commandent seules. Vous suivez tout : livraison, paiement, stock.", lpBlockT:"UN LIEN. ZÉRO MESSAGE.", lpBlockX:"Fini les « combien ? » et « c’est dispo ? » en privé : vos clientes voient tout et commandent directement.", lpFeatT:"Tout ce qu’il vous faut", lpFt1:"Vitrine jolie", lpFx1:"Mini-site avec photos, catégories, promos et panier.", lpFt2:"Commandes & WhatsApp", lpFx2:"Notifications, messages prêts, lien de suivi pour la cliente.", lpFt3:"Stock", lpFx3:"Couleurs, tailles, goûts : le stock baisse tout seul.", lpFt4:"Livreurs", lpFx4:"Lien pour le livreur et argent encaissé suivi.", lpFt5:"CliQ & à la livraison", lpFx5:"Paiement CliQ avec preuve, ou en espèces.", lpFt6:"Tableau de bord", lpFx6:"Ventes, bénéfice, meilleurs produits.", lpPlan:"Abonnement unique", lpMonth:"mois", lpI1:"Vitrine en ligne illimitée", lpI2:"Commandes et clientes illimitées", lpI3:"Gestion de stock et livreurs", lpI4:"Codes promo et reçus PDF", lpI5:"Support en arabe sur WhatsApp", lpFaqT:"Questions fréquentes", lpQ1:"Faut-il savoir créer un site ?", lpA1:"Non. Vous ajoutez vos produits depuis votre téléphone, Daftar crée la vitrine pour vous.", lpQ2:"Comment je paie l’abonnement ?", lpA2:"Par CliQ ou virement en Jordanie, après la période d’essai gratuite.", lpQ3:"Mes clientes doivent-elles installer une application ?", lpA3:"Non. Elles ouvrent simplement votre lien et commandent.", lpQ4:"Puis-je arrêter quand je veux ?", lpA4:"Oui, sans engagement.", lpBizT:"Vous êtes une entreprise, un magasin ou un restaurant ?", lpBizX:"Daftar Matjari arrive bientôt : inscrivez-vous sur la liste d’attente.", lpBizBtn:"Liste d’attente", lpDiscover:"Découvrir Daftar", pubShopNow:"Découvrir la boutique", vitStyle:"Style de la vitrine", vitClassic:"Classique", vitClassicX:"Doux et élégant", vitBold:"Magazine", vitBoldX:"Gros titres, très visuel", noteCustPh:"ex. Joyeux anniversaire Sara", noteNeed:"Merci de remplir :", noteLbl:"Texte personnalisé demandé à la cliente", notePh:"ex. Prénom à écrire sur le gâteau", noteReq:"Obligatoire", noteHint:"La cliente écrit son texte en commandant (120 caractères max). Il apparaît dans la commande avec ✍️.", dueNeed:"Choisissez la date de livraison.", dueSoon:"Commande au moins {d} jour(s) à l’avance : choisissez une date plus tard.", dayFull:"Ce jour est complet 😔 Choisissez une autre date.", slotNeed:"Choisissez un créneau horaire.", leadHint:"Commande au moins {d} jour(s) à l’avance.", slotLbl:"Créneau de livraison", vacClosed:"La boutique est en congé : les commandes reprennent bientôt.", vacTitle:"Boutique en congé", vacDefault:"Nous prenons quelques jours de repos.", vacBack:"Les commandes reprennent le", dispoSec:"Disponibilité et créneaux", dispoHint:"Évitez d’être débordée : délai minimum, nombre de commandes par jour et créneaux de livraison.", leadLbl:"Délai minimum (jours)", leadLblX:"0 = le jour même. Ex. 1 pour les gâteaux à commander la veille.", capLbl:"Commandes max par jour", capPh:"Illimité", capLblX:"Au-delà, la date est « complète » pour les clientes.", slotsLbl:"Créneaux horaires", slotsHint:"Séparés par des virgules. Laissez vide si vous ne proposez pas de créneau.", dispoSaved:"Disponibilité enregistrée ✓", vacSec:"Mode vacances", vacHint:"La vitrine reste visible mais personne ne peut commander jusqu’à la date choisie (incluse).", vacUntil:"jusqu’au", vacMsg:"Message aux clientes", vacStart:"Activer le mode vacances", vacStop:"Terminer les vacances", vacOn:"Mode vacances activé", vacNeedDate:"Choisissez la date de fin.", vacSaved:"Mode vacances activé 🌴", vacEnded:"Bon retour ! Les commandes sont rouvertes.", vacSellerNote:"les clientes voient votre vitrine mais ne peuvent pas commander.", rvTitle:"Avis des clientes", rvThanks:"Merci pour votre avis ! 💛", rvAsk:"Comment s’est passée votre commande ?", rvPh:"Un petit mot (facultatif)…", rvSend:"Envoyer mon avis", rvTab:"Avis clientes", mRev:"Notes et commentaires de vos clientes", rvN:"avis visibles", rvHint:"Les clientes notent leur commande depuis leur lien de suivi, une fois reçue. Vous pouvez masquer un avis.", rvHide:"Masquer", rvShow:"Afficher", rvShown:"Visible sur la vitrine", rvHidden:"Masqué sur la vitrine", rvEmptyT:"Pas encore d’avis", rvEmptyX:"Après une livraison, demandez un avis à la cliente depuis la commande (bouton ⭐).", rvNoTable:"Les avis ne sont pas encore activés : exécutez la mise à jour SQL v27 dans Supabase.", rvAskBtn:"Demander un avis sur WhatsApp", rvAskMsg:"Bonjour {name} 😊 Merci pour votre commande chez {shop} ! Votre avis nous aide beaucoup : vous pouvez nous noter en 10 secondes ici ⭐", bcTitle:"Message groupé", bcHint:"Préparez un message, puis envoyez-le cliente par cliente sur WhatsApp (un clic chacune). Évitez d’envoyer trop souvent pour ne pas être bloquée.", bcAud:"À qui ?", bcAll:"Toutes mes clientes", bcRecent:"Clientes du dernier mois", bcLoyal:"Clientes fidèles (3 commandes et +)", bcSleep:"Clientes sans commande depuis 2 mois", bcCity:"Clientes d’une ville", bcTpl:"Modèles", bcT1:"🆕 Nouveau produit", bcT2:"🏷️ Promo", bcT3:"🌴 Retour de vacances", bcM1:"Bonjour {name} 🌸 Nouveau chez nous ! Découvrez-le sur notre boutique :", bcM2:"Bonjour {name} 🎁 Promo spéciale cette semaine seulement ! Profitez-en vite :", bcM3:"Bonjour {name} 😊 Nous sommes de retour ! Les commandes sont ouvertes :", bcMsg:"Message", bcPh:"Écrivez votre message…", bcName:"{name} est remplacé par le prénom de la cliente.", bcLink:"Ajouter le lien de ma boutique", bcPeople:"clientes", bcSent:"envoyés", bcCopy:"Copier les numéros", bcCopied:"Numéros copiés ✓", bcSend:"Envoyer", bcDone:"Envoyé", bcNone:"Aucune cliente avec numéro WhatsApp dans ce groupe.", bcClose:"Fermer", pxSec:"Pixel Facebook / Instagram", pxHint:"Pour vos publicités sponsorisées : Facebook mesure les visites, ajouts au panier et commandes de votre vitrine.", pxLbl:"ID du pixel", pxWhere:"Où le trouver : Meta Business Suite ▸ Gestionnaire d’événements ▸ Sources de données ▸ votre pixel (un numéro de 15 à 16 chiffres).", pxErr:"L’ID du pixel doit contenir 10 à 20 chiffres.", pxSaved:"Pixel enregistré ✓", dVisits:"Visites de la vitrine", dVisitsX:"ouvertures du lien", dVisitsS:"visites", dConv:"Taux de conversion", lgTerms:"Conditions d’utilisation", lgPrivacy:"Confidentialité", lgUpdated:"Mise à jour", rpTitle:"Échanges et retours", rpHint:"Affiché en bas de votre vitrine : rassure les clientes avant de commander.", rpPh:"ex. Échange possible sous 3 jours si l’article n’est pas porté. Les gâteaux ne sont ni repris ni échangés.", rpSaved:"Politique enregistrée ✓", hpTab:"Aide", mHelp:"Questions fréquentes et contact", hpTitle:"Comment pouvons-nous vous aider ?", hpSub:"Les réponses aux questions les plus fréquentes. Sinon, écrivez-nous.", hpSearch:"Rechercher une question…", hpContact:"Besoin d’aide ?", hpContactX:"Nous répondons en arabe, français ou anglais.", hp1q:"Comment partager ma boutique ?", hp1a:"Accueil ▸ « Lien de ma boutique » ▸ Copier ou Partager sur WhatsApp. Mettez ce lien dans votre bio Instagram et sur Facebook : vos clientes commandent seules.", hp2q:"Comment ajouter un produit avec photos et options ?", hp2a:"Produits ▸ + Nouveau produit. Ajoutez la photo principale, jusqu’à 5 autres photos, le prix, la catégorie, puis les options (couleur, taille, suppléments) ou un texte personnalisé.", hp3q:"Comment fonctionne le stock ?", hp3a:"Stock ▸ + Ajouter au stock. Le stock est réservé quand la cliente commande, devient vendu quand vous envoyez en livraison, et revient si la commande est refusée. Utilisez « Ajuster » pour un achat, un retour, une perte ou un inventaire.", hp4q:"Comment recevoir les paiements CliQ ?", hp4a:"Paramètres ▸ Boutique : écrivez votre alias CliQ. La cliente voit l’alias, paie, puis envoie la capture du reçu, visible dans la commande (📎 Preuve de paiement).", hp5q:"Comment travailler avec un livreur ?", hp5a:"Plus ▸ Livreurs ▸ + Nouveau livreur, puis envoyez-lui son lien. Quand vous envoyez une commande en livraison, choisissez le livreur : il confirme la livraison et l’argent encaissé depuis son lien.", hp6q:"Comment créer un code promo ?", hp6a:"Paramètres ▸ Codes promo ▸ + Nouveau code : pourcentage, montant fixe ou livraison offerte, avec minimum, date de fin et nombre d’utilisations.", hp7q:"Comment fermer ma boutique quelques jours ?", hp7a:"Paramètres ▸ Disponibilité ▸ Mode vacances : choisissez la date de fin et un message. La vitrine reste visible mais les commandes sont suspendues.", hp8q:"Comment payer mon abonnement ?", hp8a:"Paramètres ▸ Abonnement : transférez le montant par CliQ ou virement, puis déclarez le paiement. Il est confirmé après vérification.", exTab:"Dépenses", mExp:"Achats, emballages, publicité… → bénéfice net", exNew:"Dépense", exEdit:"Modifier la dépense", exCat:"Catégorie", exAmount:"Montant", exDay:"Date", exLabel:"Détail", exLabelPh:"ex. Farine et sucre, fournisseur X", exErrAmt:"Écrivez un montant.", exSaved:"Dépense enregistrée ✓", exDelQ:"Supprimer cette dépense ?", exTotal:"Dépenses", exN:"dépense(s)", exNet:"Bénéfice net", exNetX:"Bénéfice brut − dépenses", exGrossX:"Ventes reçues − prix d’achat", exByCat:"Par catégorie", exSee:"Voir", exEmptyT:"Aucune dépense ce mois-ci", exEmptyX:"Notez vos achats de matières, emballages, publicités… pour connaître votre vrai bénéfice.", exNoTable:"Les dépenses ne sont pas encore activées : exécutez la mise à jour SQL v28 dans Supabase.", ex_stock:"Matières / marchandise", ex_packaging:"Emballage", ex_ads:"Publicité", ex_delivery:"Livraison", ex_subscription:"Abonnements", ex_tools:"Matériel", ex_other:"Autre", card:"Carte bancaire", cardPaid:"Payé par carte", cardWait:"Paiement par carte en attente", cardRedirect:"Votre commande est enregistrée. Payez maintenant par carte en toute sécurité (Visa, Mastercard).", cardPayNow:"Payer par carte", cardOpening:"Ouverture du paiement sécurisé…", cardErr:"Le paiement par carte n’a pas pu s’ouvrir. Réessayez ou contactez la boutique.", cardSec:"Paiement par carte (PayTabs)", cardHint:"Vos clientes paient par Visa / Mastercard sur la page sécurisée PayTabs ; l’argent arrive sur votre compte PayTabs. Il faut un compte marchand PayTabs Jordanie.", cardOn:"Proposer le paiement par carte sur ma vitrine", cardProfile:"Profile ID PayTabs", cardKey:"Server Key PayTabs", cardKeySaved:"enregistrée", cardKeyHint:"La clé est gardée en sécurité sur le serveur : elle ne s’affiche plus jamais, même pour vous. Laissez vide pour la garder.", cardIncomplete:"Il manque le Profile ID ou la Server Key : la carte ne s’affichera pas encore sur la vitrine.", cardProfErr:"Le Profile ID contient uniquement des chiffres.", cardSaved:"Paiement par carte enregistré ✓", shipSec:"Société de livraison", shipNone:"— Aucune —", shipRef:"N° de suivi du colis", shipTrack:"Suivre le colis", shipOther:"Autre transporteur", crBtn:"Transporteur", crTitle:"Envoyer au transporteur", crHint:"Pour les commandes en attente et en livraison : exportez la liste pour votre société de livraison (Aramex, SMSA…) ou imprimez les étiquettes à coller sur les colis.", crCount:"Commandes concernées", crCsv:"Exporter (Excel)", crLabels:"Imprimer les étiquettes", crApi:"L’envoi automatique au transporteur (API) sera activé dès que vous aurez un compte professionnel chez lui.", crPcs:"pièce(s)", crCod:"À encaisser :", cardKeyErr:"Server Key invalide : copiez-la depuis PayTabs › Developers › Key management (elle commence par S). Ce n’est pas votre mot de passe.",cliqWallet:"CliQ / Portefeuille", cliqWalletHint:"Depuis votre banque ou votre portefeuille électronique : choisissez « Virement CliQ » et collez cet alias.", cliqWalletSeller:"Votre alias peut être lié à votre banque ou à votre portefeuille (Zain Cash, Orange Money…). Les clientes paient depuis n’importe quelle banque ou portefeuille.",close:"Fermer", qrBtn:"QR code", qrTitle:"QR code de votre boutique", qrHint:"Imprimez-le sur vos sachets, boîtes et cartes : la cliente scanne avec l’appareil photo et arrive directement sur votre vitrine.", qrScan:"Scannez pour commander", qrPng:"Télécharger l’image", qrPrint:"Imprimer 12 étiquettes", rulesSec:"Minimum et livraison gratuite", minLbl:"Montant minimum de commande", minHint:"Vide = pas de minimum. Calculé sur les produits, sans la livraison.", fzLbl:"Livraison gratuite par ville / quartier", fzHint:"Ex. gratuite à Abdoun dès 20 JOD. Mettez 0 pour une livraison toujours gratuite dans cette zone.", fzAll:"Toute la ville", fzFrom:"Gratuite dès", fzAdd:"Ajouter une zone", fzNone:"Aucune zone pour l’instant.", rulesSaved:"Règles enregistrées ✓", minNote:"Commande minimum : {m} JOD — ajoutez encore {r} JOD.", minErr:"Le montant minimum de commande n’est pas atteint.", zoneNote:"Livraison offerte dans votre quartier dès {m} JOD.", zoneOk:"Livraison offerte dans votre quartier 🎉", pubZones:"Livraison gratuite dans certains quartiers", pubMin:"Minimum", giftOn:"🎁 C’est un cadeau", giftTo:"Nom du destinataire", giftPhone:"Téléphone du destinataire", giftMsg:"Message sur la carte", giftMsgPh:"Ex. Joyeux anniversaire ❤️", giftHide:"Ne pas montrer le prix au destinataire", giftCodWarn:"Cadeau sans prix : payez par CliQ / portefeuille ou par carte, le destinataire ne doit rien payer.", giftTitle:"Commande cadeau", giftFor:"Pour", giftNoPrice:"Ne pas montrer le prix", giftPrint:"Imprimer la carte cadeau", giftSlip:"Contenu du colis", reorder:"Commander à nouveau", reorderOk:"Votre commande précédente a été ajoutée au panier. Vérifiez puis envoyez.", reorderSkip:"Certains produits ne sont plus disponibles ou doivent être choisis à nouveau.", tiktok:"Lien TikTok", ttPxLbl:"ID du pixel TikTok", ttPxWhere:"Où le trouver : TikTok Ads Manager › Outils › Événements › Web › votre pixel (ex. C4ABC123DEF456).", ttPxErr:"ID du pixel TikTok invalide (lettres et chiffres seulement).", moreSale:"Plus d’options de vente", preLbl:"📅 Précommande : disponible à partir du", preHint:"Les clientes peuvent commander dès maintenant, pour une date à partir de ce jour.", untilLbl:"⏳ Édition limitée : en vente jusqu’au", untilHint:"Le produit disparaît de la vitrine après cette date.", tiersLbl:"📦 Packs : prix à la pièce selon la quantité", tiersHint:"Ex. dès 3 pièces → 9 JOD la pièce. Le prix baisse automatiquement dans le panier.", tierFrom:"Dès", tierPcs:"pièces →", tierEach:"JOD / pièce", tierAdd:"Ajouter un palier", videoLbl:"🎬 Vidéo (lien YouTube, TikTok, Instagram ou Facebook)", videoErr:"Lien vidéo invalide : il doit commencer par https://", bPre:"Précommande", bUntil:"Jusqu’au", bPack:"Pack", preFrom:"Disponible à partir du", untilTxt:"En vente jusqu’au", packEach:"la pièce", watchVideo:"Voir la vidéo", preNeed:"Précommande : choisissez une date à partir du {d}.", packLine:"prix pack", loySec:"Carte de fidélité", loyHint:"Récompensez les clientes fidèles : après X commandes livrées, la suivante reçoit automatiquement la récompense (non cumulable avec un code promo).", loyOn:"Activer la carte de fidélité", loyN:"Nombre de commandes livrées", loyKind:"Récompense", loyPct:"% de réduction", loyAmt:"Montant offert (JOD)", loyFree:"Livraison offerte", loyVal:"Valeur", loySaved:"Carte de fidélité enregistrée ✓", loyErr:"Vérifiez le nombre (2 à 50) et la valeur.", loyChip:"Fidélité : {r} après {n} commandes", loyReward:"Récompense fidélité", loyReady:"🎉 Votre récompense fidélité sera appliquée à cette commande.", loyLeft:"💝 Encore {k} commande(s) livrée(s) pour obtenir : {r}.", loyGot:"🎉 Récompense fidélité appliquée !", loyCard:"Carte de fidélité", rPct:"−{v}%", rAmt:"−{v} JOD", rFree:"livraison offerte", catBtn:"Catalogue Instagram", catDone:"{n} produit(s) exporté(s) — les produits sans photo sont ignorés. Importez le fichier dans Meta Commerce Manager › Catalogue › Sources de données.", cfSec:"Fausses commandes", cfHint:"Les commandes en ligne d’une nouvelle cliente payées à la livraison sont marquées « À confirmer ». Envoyez-lui un message WhatsApp avant de préparer.", cfOn:"Marquer « À confirmer » les commandes des nouvelles clientes", cfTag:"À confirmer", cfBanner:"Nouvelle cliente, paiement à la livraison : confirmez la commande avant de la préparer.", cfAsk:"Demander confirmation", cfDone:"Commande confirmée", cfOk:"Confirmée", cfSaved:"Réglage enregistré ✓", cfMsg:"Bonjour {n}, nous avons bien reçu votre commande n°{no} chez {s} ({t} JOD). Merci de répondre « oui » pour la confirmer 🙏", phoneJo:"Numéro invalide : un mobile jordanien commence par 077, 078 ou 079 (10 chiffres). Pour un numéro étranger, commencez par +.", pubConfirmTip:"Pour que votre commande soit préparée plus vite, confirmez-la sur WhatsApp 👇", dmSec:"Nom de domaine personnel", dmHint:"Ex. rana-sweets.com : vos clientes tapent votre propre adresse et arrivent sur votre vitrine.", dmLbl:"Votre domaine (sans https://)", dmErr:"Domaine invalide (ex. rana-sweets.com).", dmTaken:"Ce domaine est déjà utilisé par une autre boutique.", dmSaved:"Domaine enregistré ✓", dmSteps:"1. Achetez le domaine (Namecheap, GoDaddy…). 2. Enregistrez-le ici. 3. Envoyez-le au support Daftar : nous l’activons et vous indiquons les 2 réglages DNS à copier chez votre fournisseur.", dmSend:"Envoyer au support", dmMail:"Nouveau domaine à activer", rpBtn:"Rapport mensuel", rpTitle:"Rapport mensuel", rpMonth:"Mois", rpPrint:"Imprimer / PDF", rpWa:"Envoyer sur WhatsApp", rpMail:"Envoyer par e-mail", rpReady:"📄 Votre rapport de {m} est prêt", rpOpen:"Voir le rapport", rpSales:"Ventes (livrées)", rpOrders:"Commandes reçues", rpDelivered:"Livrées", rpRefused:"Refusées", rpAvg:"Panier moyen", rpGross:"Bénéfice brut", rpExp:"Dépenses", rpNet:"Bénéfice net", rpNewC:"Nouvelles clientes", rpVisits:"Visites de la vitrine", rpConv:"Conversion", rpTopP:"Top produits", rpTopC:"Meilleures clientes", rpExpCat:"Dépenses par catégorie", rpVs:"vs mois précédent", rpNone:"Aucune donnée ce mois-ci.", rpGen:"Généré par Daftar le", aiBtn:"Écrire avec l’IA", aiBusy:"Rédaction…", aiLimit:"Limite du jour atteinte (30 descriptions). Réessayez demain.", aiFallback:"Suggestion automatique (l’IA n’est pas encore activée).", aiDone:"Description proposée ✓ — relisez-la et modifiez-la si besoin.", dash:"Tableau de bord", dToday:"Aujourd’hui", d7:"7 jours", d30:"30 jours", dMonth:"Ce mois", dPrevMonth:"Mois dernier", dYear:"Cette année", dSales:"Ventes livrées", dOrders:"Commandes reçues", dAvg:"Panier moyen", dRefuse:"Taux de refus", dVsPrev:"vs période précédente", dCollected:"Encaissé", dToCollect:"À encaisser", dInProgress:"En cours (attente + livraison)", dChart:"Ventes livrées par jour", dChartM:"Ventes livrées par mois", dTopProducts:"Produits les plus vendus", dTopCustomers:"Meilleures clientes", dTopAreas:"Villes", dQty:"Qté", dAmount:"Montant", dOrdersN:"commandes", dNone:"Pas encore de vente livrée sur cette période.", dOnline:"Commandes en ligne", dDeliveryFees:"dont livraison", dTable:"Voir le tableau", orders:"Commandes", customers:"Clients", space:"Paramètres", adminTab:"Admin", all:"Toutes",
    search:"Rechercher un nom, un téléphone, un quartier…",
    newOrder:"Nouvelle commande", newCustomer:"Nouveau client", editCustomer:"Modifier le client",
    toShipping:"Envoyer en livraison", toDelivered:"Marquer reçue", back:"Revenir en arrière",
    wa:"Prévenir sur WhatsApp", del:"Supprimer", confirmDel:"Supprimer cette commande ?", yes:"Oui, supprimer", no:"Annuler",
    customer:"Client", existing:"Choisir un client", addNew:"+ Nouveau client", name:"Nom", phone:"Téléphone", area:"Quartier", city:"Ville", chooseCity:"Choisir la ville", chooseArea:"Choisir le quartier", otherArea:"Autre quartier…", otherCity:"Autre ville…", typeArea:"Écrivez le nom du quartier", typePlace:"Écrivez la ville et le quartier", errCity:"Choisissez la ville et le quartier de livraison.",
    products:"Produits", product:"Produit", qty:"Qté", price:"Prix", addLine:"+ Ajouter un produit",
    delivery:"Frais de livraison", payment:"Paiement", cod:"À la livraison", cliq:"CliQ", due:"Date de livraison", note:"Note",
    total:"Total", save:"Enregistrer", cancel:"Annuler",
    errCust:"Choisissez un client ou saisissez son nom et son téléphone.", errItems:"Ajoutez au moins un produit avec un prix.",
    ordersN:"commandes", spent:"dépensé", last:"Dernière", noOrders:"Aucune commande pour l’instant. Appuyez sur « Nouvelle commande ».",
    noMatch:"Aucune commande dans cette vue.", noCustomers:"Aucun client pour l’instant. Ils s’ajoutent quand vous créez une commande.",
    viewOrders:"Voir ses commandes", edit:"Modifier",
    saved:"Commande enregistrée", updated:"Statut mis à jour", deleted:"Supprimé", custSaved:"Client enregistré",
    err:"L’enregistrement a échoué. Vérifiez la connexion et réessayez.",
    today:"Aujourd’hui", tomorrow:"Demain", cur:"JOD", filtered:"Filtré sur", clear:"Tout voir",
    settings:"Paramètres de la boutique", shopName:"Nom de la boutique", facebook:"Lien Facebook", instagram:"Lien Instagram",
    waNum:"Numéro WhatsApp de la boutique", cliqAlias:"Mon alias CliQ (pour que les clients me paient)",
    linksHint:"Collez le lien complet ou juste le nom du compte (@...).", profileSaved:"Paramètres enregistrés",
    commSec:"Commission Daftar", commIntro:"Daftar prend une commission sur les commandes reçues du mois.", rate:"Taux",
    month:"Mois", salesDelivered:"Ventes reçues", ordersCount:"commandes", commDue:"Commission due", paidAmt:"Déjà payé",
    remaining:"Reste à payer", payHow:"Payer par CliQ à l’alias", payIban:"Ou par virement bancaire", copy:"Copier", copied:"Copié",
    payRef:"Référence du virement (facultatif)", iPaid:"J’ai payé", paidOk:"Paiement déclaré. Il sera vérifié.",
    nothingDue:"Rien à payer pour ce mois.", history:"Mes paiements", noPayments:"Aucun paiement.",
    notConfigured:"Le compte de paiement Daftar n’est pas encore configuré.",
    stPending:"À vérifier", stConfirmed:"Confirmé", stRejected:"Refusé",
    setupTitle:"Configurez votre boutique", setupIntro:"3 étapes rapides. Vous pourrez tout modifier plus tard dans « Paramètres ».",
    step:"Étape", of:"sur", stLang:"Choisissez votre langue", stShop:"Votre boutique", stLinks:"Réseaux sociaux et paiement",
    next:"Suivant", prev:"Retour", start:"Commencer", errShop:"Indiquez au moins le nom de la boutique.", welcome:"Bienvenue", optional:"facultatif",
    login:"Se connecter", signup:"Créer un compte", email:"E-mail", password:"Mot de passe", passwordHint:"6 caractères minimum",
    forgot:"Mot de passe oublié ?", sendReset:"Envoyer le lien", resetSent:"Un lien de réinitialisation a été envoyé à votre e-mail.",
    checkEmail:"Compte créé. Ouvrez l’e-mail de confirmation, puis revenez vous connecter.",
    newPassword:"Nouveau mot de passe", setPassword:"Changer le mot de passe", passwordChanged:"Mot de passe changé.",
    authFail:"E-mail ou mot de passe incorrect.",notConfirmed:"E-mail pas encore confirmé. Ouvrez le lien reçu par e-mail, puis reconnectez-vous.", authTagline:"Vos commandes, vos clients, au même endroit.",
    logout:"Se déconnecter", account:"Compte",
    configMissing:"L’application n’est pas encore reliée à Supabase. Ouvrez le fichier config.js et collez l’adresse et la clé de votre projet (guide, étape 3).",
    adminTitle:"Administration Daftar", recvSec:"Compte de réception des commissions", bank:"Banque", chooseBank:"Choisir une banque",
    holder:"Titulaire du compte", iban:"IBAN", ibanHint:"Format jordanien : JO + 28 caractères (30 au total).",
    ibanErr:"IBAN invalide. Vérifiez les 30 caractères.", adminCliq:"Alias CliQ de réception", rateLbl:"Taux de commission (%)",
    rateErr:"Le taux doit être entre 0 et 50 %.", sellersSec:"Vendeuses et commissions", shop:"Boutique", declared:"Déclaré",
    confirmedAmt:"Confirmé", paysSec:"Paiements du mois", confirm:"Confirmer", reject:"Refuser",
    checkBank:"Vérifiez la réception sur votre compte avant de confirmer.", unnamed:"Boutique sans nom", noSellers:"Aucune vendeuse inscrite.",
    products:"Produits", newProduct:"Nouveau produit", editProduct:"Modifier le produit", description:"Description", photo:"Photo",
    choosePhoto:"Choisir une photo", changePhoto:"Changer la photo", available:"Disponible", hidden:"Masqué", hide:"Masquer", show:"Afficher",
    noProducts:"Aucun produit. Ajoutez vos produits avec photo et prix : vos clients pourront commander eux-mêmes.",
    productSaved:"Produit enregistré", confirmDelProduct:"Supprimer ce produit ?", errProduct:"Indiquez le nom et le prix du produit.",
    uploading:"Envoi de la photo…", photoErr:"La photo n’a pas pu être envoyée. Essayez une autre image.",
    shopLink:"Lien de commande de ma boutique", shopLinkHint:"Mettez ce lien dans votre bio Instagram, sur Facebook et envoyez-le sur WhatsApp : vos clients commandent eux-mêmes.",
    open:"Ouvrir", shareWa:"Partager sur WhatsApp", slugLbl:"Adresse de ma boutique", slugHint:"Lettres minuscules, chiffres et tirets (3 à 40).",
    slugErr:"Adresse invalide : lettres minuscules, chiffres et tirets seulement (3 à 40).", slugTaken:"Cette adresse est déjà prise. Choisissez-en une autre.",
    defaultFee:"Frais de livraison standard (JOD)", fromCatalog:"+ Ajouter depuis mes produits", online:"En ligne", newOnline:"Nouvelle commande en ligne !",
    pubOrder:"Commander", pubYourOrder:"Votre commande", pubItems:"article(s)", pubSubtotal:"Sous-total", pubFee:"Livraison", pubYourInfo:"Vos informations",
    pubSend:"Envoyer la commande", pubSending:"Envoi…", pubPickOne:"Choisissez au moins un produit.", pubNameErr:"Indiquez votre nom.", pubPhoneErr:"Indiquez un numéro de téléphone valide.",
    pubThanks:"Merci ! Votre commande a été envoyée.", pubOrderNo:"Commande n°", pubWillContact:"La boutique va vous contacter pour confirmer.",
    pubWaSeller:"Envoyer ma commande sur WhatsApp", pubAgain:"Passer une autre commande", pubNotFound:"Cette boutique est introuvable. Vérifiez le lien.",
    pubTooMany:"Trop de commandes en peu de temps. Réessayez dans quelques minutes.", pubEmpty:"Cette boutique n’a pas encore de produits en ligne.",
    pubPayCliq:"Paiement CliQ à l’alias", pubPowered:"Commandes gérées avec Daftar", pubDateErr:"Date de livraison invalide.",
    refused:"Refusée", drivers:"Livreurs", newDriver:"Nouveau livreur", editDriver:"Modifier le livreur", driver:"Livreur", noDriver:"Sans livreur",
    chooseDriver:"Choisir le livreur", confirmShip:"Confirmer l’envoi", sendDriver:"Envoyer au livreur", address:"Adresse détaillée", addressPh:"Rue, immeuble, étage…",
    toPending:"Remettre en attente", reason:"Raison", collected:"Encaissé par le livreur", noDrivers:"Aucun livreur. Ajoutez vos livreurs : chacun reçoit un lien pour voir ses livraisons et confirmer « Reçue » ou « Refusée ».",
    driverLink:"Lien du livreur", sendLink:"Envoyer le lien sur WhatsApp", newLink:"Nouveau lien", newLinkOk:"Nouveau lien créé. L’ancien ne fonctionne plus.",
    inDelivery:"en livraison", cashToSettle:"Argent à récupérer", settle:"Argent reçu", settled:"Argent enregistré comme reçu", driverSaved:"Livreur enregistré",
    confirmDelDriver:"Supprimer ce livreur ?", errDriver:"Indiquez le nom du livreur.",
    drvTitle:"Mes livraisons", drvFor:"Livreur", drvNone:"Aucune livraison en cours.", drvToCollect:"À encaisser", drvPaidCliq:"Payé par CliQ", drvCall:"Appeler",
    drvDelivered:"Reçue ✓", drvRefused:"Refusée ✗", drvCash:"Montant encaissé (JOD)", drvReason:"Raison du refus", drvConfirm:"Confirmer",
    drvReasons:"Client absent|Client a refusé|Adresse introuvable|Téléphone injoignable", drvDone:"Terminées aujourd’hui", drvTotal:"Total encaissé aujourd’hui",
    drvRefresh:"Actualiser", drvBadLink:"Ce lien n’est plus valide. Demandez un nouveau lien à la boutique.", drvSaved:"Enregistré", drvOpenMap:"Carte",
    payPaid:"Déjà payé ✓", payCod:"Paiement à la livraison", payCliqWait:"CliQ : paiement en attente", markPaid:"Marquer payé", markUnpaid:"Marquer non payé",
    alreadyPaid:"Déjà payé (CliQ ou autre)", prodFee:"Frais de livraison de ce produit (JOD)", prodFeeHint:"Laissez vide pour utiliser les frais standard de la boutique.", deliveryShort:"Livraison",freeDelivery:"Gratuite",
    subSec:"Mon abonnement",adminFree:"Compte gérant : aucun abonnement à payer ✓", perMonth:"/ mois", subTrial:"Essai gratuit jusqu’au", subActive:"Abonnement actif jusqu’au", subGrace:"Abonnement expiré le", subLate:"Abonnement expiré depuis le",
    subPendingApproval:"En attente de validation par Daftar", subSuspended:"Boutique suspendue", duration:"Durée", monthsN:"mois", payRefLbl:"Référence à écrire dans la note du virement",
    bannerPending:"Votre boutique est en attente de validation par Daftar. Votre lien client sera actif dès la validation.",
    bannerSoon:"Votre abonnement se termine le", bannerSoon2:"Payez maintenant pour ne pas interrompre votre lien boutique.",
    bannerGrace:"Votre abonnement a expiré. Votre lien boutique sera suspendu dans quelques jours : payez pour le garder actif.",
    bannerLate:"Abonnement expiré : votre lien boutique est suspendu. Payez pour le réactiver.", bannerSuspended:"Votre boutique est suspendue. Contactez Daftar.",
    payNow:"Payer mon abonnement", pubClosed:"Cette boutique est temporairement indisponible.", errWa:"Indiquez le numéro WhatsApp de la boutique.",
    waTaken:"Ce numéro WhatsApp est déjà utilisé par une autre boutique.", subPaidOk:"Paiement déclaré. Votre abonnement sera prolongé après vérification.",
    sellersSub:"Boutiques", stToApprove:"À valider", stTrial:"Essai", stActive:"Active", stLate:"Impayée", stGrace:"En retard", stSuspended:"Suspendue",
    approve:"Valider", suspend:"Suspendre", reactivate:"Réactiver", addMonth:"+1 mois offert", dupWarn:"⚠️ Doublon possible avec", paidUntil:"Payé jusqu’au",
    orders30:"commandes (30 j)", pendingPay:"Paiement à vérifier", subSettings:"Abonnement", priceLbl:"Prix mensuel (JOD)", trialLbl:"Essai gratuit (jours)",
    graceLbl:"Délai de grâce (jours)", sellerUpdated:"Boutique mise à jour", paysAll:"Paiements d’abonnement", openShop:"Voir la boutique", optSec:"Options et suppléments", optPhoto:"Photo du choix", dOptsSec:"Modes de livraison", dOptsHint:"La cliente choisit elle-même (ex. : Normal – lendemain 3 JOD, Express – le jour même 5 JOD). S’il n’y a aucun mode, les frais de livraison habituels s’appliquent.", dOptName:"ex. Normal – lendemain", dOptAdd:"+ Ajouter un mode", dOptsSaved:"Modes de livraison enregistrés", deliveryMode:"Livraison", chooseDelivery:"Choisissez la livraison", cliqPayTitle:"Payer par CliQ", cliqPayTo:"Transférez le montant à l’alias CliQ :", cliqAmount:"Montant à transférer", proofLbl:"Preuve de paiement (capture du reçu)", proofPick:"Ajouter la capture", proofChange:"Changer", proofErr:"Ajoutez la capture du reçu CliQ pour confirmer le paiement.", proofView:"📎 Preuve de paiement", proofUploadErr:"Envoi de la capture impossible. Réessayez.", optHint:"Ex. : couleur de la cage (la cliente en choisit une) ou suppléments payants (nourriture, fleurs, sciure…).", addChoiceGroup:"+ Choix (ex. couleur)", addExtrasGroup:"+ Suppléments payants", gOne:"Choix obligatoire (un seul)", gOpt:"Choix facultatif (un seul)", gMany:"Suppléments facultatifs", choiceName:"Choix", extraPrice:"Prix en plus", addChoice:"+ Ajouter", delGroup:"Supprimer le groupe", phColor:"Couleur de la cage", phExtras:"Suppléments", phChoice:"ex. Jaune", phExtra:"ex. Nourriture", pubChoose:"Choisir", pubFrom:"À partir de", pubAddToOrder:"Ajouter à la commande", optMissing:"Choisissez :", optNone:"Aucun", optChoose:"Choisir", optAddExtra:"+ Ajouter un supplément…", supLbl:"Supplément", bellTitle:"Nouvelles commandes", stLabA:"Caractéristique 1", stLabB:"Caractéristique 2", stLabAPh:"ex. Couleur, Goût, Parfum", stLabBPh:"ex. Taille, Poids, Volume", stLabHint:"Choisissez les mots qui conviennent à votre produit : un gâteau → Goût / Taille ; un vêtement → Couleur / Taille. La cliente verra ces mots.", stValsHint:"Séparez les valeurs par des virgules pour créer toutes les combinaisons d’un coup (ex. : chocolat noir, chocolat blanc — petit, grand). Laissez vide si non utilisé.", stChoose:"Choisir", stock:"Stock", stTitle:"Gestion de stock", stRef:"Réf.", stFamily:"Famille", stArticle:"Article", stColor:"Couleur", stSize:"Taille", stIn:"QT achetée", stSold:"QT vendue", stRes:"Réservée", stAvail:"Disponible", stNew:"+ Ajouter au stock", stBuy:"+ Achat", stBuyQ:"Quantité achetée à ajouter", stEdit:"Modifier", stDel:"Supprimer", stDelQ:"Supprimer cette ligne de stock ?", stEmpty:"Aucun article en stock. Ajoutez vos achats : choisissez le produit, les couleurs et les tailles, et la quantité achetée.", stProduct:"Produit (du catalogue)", stColors:"Couleurs", stSizes:"Tailles", stMultiHint:"Séparez par des virgules pour créer toutes les combinaisons d’un coup (ex. : rouge, bleu — S, M, L). Laissez vide si sans couleur / sans taille.", stQtyEach:"Quantité achetée (pour chaque ligne)", stSaved:"Stock enregistré", stNoProducts:"Ajoutez d’abord vos produits dans « Produits ».", stExport:"Exporter (Excel)", stSearch:"Rechercher réf., article, couleur…", stKTotal:"Articles", stKStock:"Pièces disponibles", stKLow:"Stock faible", stKOut:"Épuisés", stLowHint:"Réservée = commandes en attente. Elle devient « vendue » à la confirmation (en livraison) et revient en stock si la commande est refusée.", stDup:"Cette combinaison existe déjà pour ce produit.", stChooseColor:"Choisir la couleur", stChooseSize:"Choisir la taille", stPickVariant:"Faites votre choix avant d’ajouter.", mySettings:"Paramètres", stockLbl:"Quantité en stock", stockHint:"Laissez vide si illimité. Le stock baisse à chaque commande en ligne et remonte si elle est refusée.", stockShort:"Stock", outOfStock:"Épuisé", lowStock:"Bientôt épuisé", leftN:"Plus que", lowStockBanner:"⚠️ Stock faible :", qtyPh:"Qté", outErr:"Désolé, la quantité demandée n’est plus disponible. La page a été mise à jour.", langLbl:"Langue", logoLbl:"Logo de la boutique", logoPick:"Changer le logo", logoSaved:"Logo enregistré", accountMenu:"Mon compte", newTag:"Nouveau", notifSec:"Notifications", notifHint:"Recevez une notification sur ce téléphone à chaque nouvelle commande, même application fermée.", notifOn:"Activées sur cet appareil ✓", notifOff:"Désactivées sur cet appareil", notifEnable:"🔔 Activer les notifications", notifDisable:"Désactiver", notifDenied:"Notifications bloquées : autorisez-les dans les réglages du navigateur pour ce site.", notifUnsupported:"Ce navigateur ne permet pas les notifications.", notifIos:"Sur iPhone : ajoutez d’abord Daftar à l’écran d’accueil (Partager ▸ Sur l’écran d’accueil), puis ouvrez-le depuis l’icône.", notifDone:"Notifications activées", notifErr:"Activation impossible", notifPushSvc:"Le service de notifications du téléphone ne répond pas. Utilisez Google Chrome (pas Brave ni le navigateur Mi), vérifiez que les notifications de Chrome sont autorisées dans les réglages du téléphone et que Google Play Services est à jour, puis réessayez.", choiceLbl:"Choix", chooseSup:"Choisir le supplément", chooseChoice:"Choisir", optRequired:"obligatoire", optsLbl:"Options", optsCount:"choix", delSeller:"Supprimer", delSellerQ:"Supprimer définitivement cette boutique et toutes ses données (commandes, clients, produits, livreurs, paiements) ? Cette action est irréversible.", delSellerYes:"Oui, supprimer", sellerDeleted:"Boutique supprimée",
    aDash:"Tableau de bord", aSellers:"Abonnées", aPays:"Paiements", aSettings:"Réglages", kTotal:"Boutiques inscrites", kPaying:"Abonnées payantes",
    kTrial:"En essai", kToApprove:"À valider", kLate:"En retard / impayées", kSusp:"Suspendues", kMonthRev:"Encaissé ce mois", kTotalRev:"Encaissé au total",
    kMrr:"Revenu mensuel attendu", kPending:"Paiements à vérifier", endingSoon:"Essais ou abonnements qui finissent dans 7 jours", nothingSoon:"Aucun dans les 7 prochains jours.",
    lateList:"Boutiques en retard", noneLate:"Aucune boutique en retard.", details:"Détails", hide2:"Masquer", exportCsv:"Exporter (Excel/CSV)",
    lastOrder:"Dernière commande", lastLogin:"Dernière connexion", joined:"Inscrite le", sales30:"Ventes livrées (30 j)", totalPaid:"Total payé",
    productsN:"produits", customersN:"clients", driversN:"livreurs", ordersTotal:"commandes au total", never:"jamais", allSt:"Toutes",
    contactUs:"Contactez-nous", contactHint:"Une question ou un problème ? L’équipe Daftar vous répond.", writeEmail:"Écrire un e-mail",
    sellersCount:"vendeuses", totalDue:"Total des commissions", loading:"Chargement…"
  },
  en: {
    brand:"Your online shop", pending:"Pending", shipping:"Out for delivery", delivered:"Received",
    costLbl:"Purchase price (cost)", costHint:"Private: never shown to customers. Used to calculate your margin and profit.", marginLbl:"Margin", dProfit:"Gross profit", dCost:"Cost of goods", dMargin:"Margin rate", dProdSales:"Product sales (excl. delivery)", dTopProfit:"Most profitable products", dNoCost:"product(s) without a purchase price: profit is incomplete.", dAddCost:"Complete", dProfitHint:"Profit = sales of delivered products − their purchase price. Delivery fees are not counted.", prSec:"Promo codes & discounts", prFree:"Free delivery from (JOD)", prFreeHint:"Leave empty to disable. E.g. 20 → free delivery for any order of 20 JOD or more.", prNew:"+ New code", prCode:"Code", prKind:"Type", kPercent:"% off", kAmount:"Fixed amount (JOD)", kFree:"Free delivery", prValue:"Value", prMin:"Minimum order (JOD)", prEnds:"Valid until", prMax:"Max uses", prUsed:"used", prOn:"Enable", prOff:"Disable", prSaved:"Code saved", prDupe:"This code already exists.", prBadCode:"Code: 3–20 letters or digits, no spaces (e.g. RAMADAN10).", prNone:"No code yet.", prUnlimited:"unlimited", pubPromo:"Promo code", pubApply:"Apply", pubRemove:"Remove", pubDiscount:"Discount", pubPromoBad:"Invalid code.", pubPromoExpired:"This code has expired.", pubPromoUsed:"This code is no longer available.", pubPromoMin:"This code is valid from", pubFreeFrom:"🎁 Free delivery from", pubFreeLeft:"Only", pubFreeLeft2:"more for free delivery", pubFreeOk:"🎁 Free delivery!", dDiscounts:"incl. discounts", trkNotFound:"Order not found. Check the link.", trkS1:"Order received", trkS2:"Out for delivery", trkS3:"Delivered", trkS3r:"Not delivered", trkH1:"Your order is being prepared", trkH2:"Your order is on its way 🚚", trkH3:"Your order has been delivered ✓", trkH3r:"Order not delivered", trkContact:"Contact the shop", trkShop:"Visit the shop", trkAuto:"This page updates automatically.", trkLink:"Your order tracking link", trkOpen:"Track my order", trkSave:"Keep this link to follow your order at any time.", trkMine:"My orders", trkCopy:"🔗 Tracking link", trkCopied:"Tracking link copied", catLbl:"Category", catPh:"e.g. Cakes, Pyjamas, Kids…", catHint:"Products in the same category are grouped in your shop.", catAll:"All", catOther:"Other", pubSearch:"Search a product…", pubNoMatch:"No matching product.", rcTitle:"Receipt", rcTo:"Customer", rcUnit:"Unit price", rcSub:"Subtotal", rcPaid:"PAID", rcToPay:"TO PAY", rcThanks:"Thank you for your order!", rcBtn:"🧾 Receipt", rcBtnPub:"🧾 Download receipt (PDF)", tmSec:"Team", tmHint:"Invite someone (sister, partner…) by e-mail. They create a Daftar account with that e-mail and get access to orders, customers, products, stock and drivers. Only you can change settings, subscription and team.", tmEmail:"Their e-mail", tmAdd:"Invite", tmJoined:"Joined ✓", tmWaiting:"Invitation pending", tmRemove:"Remove", tmRemoveQ:"Remove this person? They lose access immediately.", tmNone:"No team members yet.", tmAdded:"Invitation saved", tmBadEmail:"Invalid e-mail.", tmDup:"This person is already invited.", tmSelf:"That is your own e-mail.", tmShare:"Send the invitation", tmMsg:"Hi! I added you to my shop’s team on Daftar. Create your account with this e-mail:", tmStaffOf:"Team member", tmStaffNote:"You are part of this shop’s team. Shop settings are managed by its owner.", tmConflict:"There is an invitation for your e-mail, but your account already has its own shop.", imBtn:"📥 Import (Excel)", imTitle:"Import products from Excel", imIntro:"Add or update your whole catalogue at once from an Excel (.xlsx) or CSV file. Products that already exist (same name) are updated.", imCols:"Recognised columns:", imColsList:"Item/Name (required), Price, Purchase price, Category or Family, Description, Delivery fee, Available, Reference, Colour/Flavour, Size, Qty bought (or Qty in stock). Arabic and French column names also work.", imTemplate:"Download template", imPick:"Choose file", imProducts:"products found", imNew:"new", imUpd:"updated", imStock:"stock lines", imSkipped:"rows skipped", imNoPrice:"new product(s) without a price: they will be created hidden; add the price before showing them.", imErrRows:"Rows without a product name:", imUpdShort:"Update", imNewShort:"New", imOther:"Other file", imGo:"Import", imRunning:"Importing…", imDone:"Import finished", imFailed:"item(s) could not be imported.", imEmpty:"No products found in this file.", imNoHeader:"No “Item” or “Name” column found. Use the template.", imReadErr:"Could not read this file. Save it as .xlsx or .csv.", stTabList:"📦 Stock", stTabMoves:"🕘 History", stKPhys:"On hand (at home)", stKVal:"Stock value (cost)", stKSale:"Sales value", stNoCost:"item(s) without a purchase price: their value is not counted.", stLowHint2:"On hand = what is physically with you (available + reserved). Reserved = pending orders: it becomes “sold” on confirmation and returns to stock if the order is refused. Tap “Low stock” or “Sold out” to filter.", stShowAll:"Show all", stNoMatch:"No matching item.", stLost:"Lost/damaged", stPhys:"On hand", stPhysHint:"What you physically have = bought ± corrections − sold − lost", stAlertS:"Alert", stAdjCol:"Stock count corrections", stAvailS:"available", stSoldS:"Sold", stInS:"Bought", stAdj:"Adjust", mvPurchase:"Purchase received", mvReturn:"Customer return", mvLoss:"Damaged / lost", mvCount:"Stock count correction", adjCounted:"Counted quantity (on hand)", adjQtyIn:"Quantity received", adjQtyRet:"Quantity returned", adjQtyLoss:"Quantity damaged or lost", adjWhy:"Reason", adjHPurchase:"Goods bought and received: the quantity is added to stock.", adjHReturn:"A delivered item comes back in good condition: it is removed from sales and put back in stock.", adjHLoss:"Broken, damaged, expired or lost item: it leaves stock without being sold.", adjHCount:"You counted your pieces: enter the real number, Daftar works out the difference.", adjNote:"Comment", adjNPurchase:"e.g. supplier, invoice no.…", adjNReturn:"e.g. order #120, size too small", adjNLoss:"e.g. dropped, expired", adjNCount:"e.g. end-of-month count", stHistItem:"🕘 History", adjErrQty:"Enter a valid quantity.", adjErrRet:"Not possible: current sold quantity is", adjErrLoss:"Not possible: current on-hand quantity is", mvOrder:"Order", mvReserved:"reserved", mvSold:"sold (confirmed)", mvOrderDel:"deleted → back to stock", mvBack:"refused → back to stock", mvInitial:"Opening stock", mvEdit:"Edit", mvDelete:"Line deleted", mvAuto:"Automatic", mvSystem:"—", mvSearch:"Search item, order, comment…", mvAll:"All movements", mvOrders:"Orders", mvDate:"Date", mvAfter:"On hand after", mvWhy:"Reason", mvBy:"By", mvHint:"Every stock change is recorded here: orders, purchases, returns, losses and stock counts.", mvNoTable:"History is not enabled yet: run the SQL update v22 in Supabase.", mvEmpty:"No movement yet.", stAlertLbl:"Alert level (low stock)", stEditQtyHint:"To change quantities, use “Adjust”: every movement is kept in the history with its reason.", stAlertHint:"“Low stock” alert when the available quantity drops to this number or less.", ofVariant:"Choose", ofVarNeed:"Choose the variant for", ofVarShort:"Not enough stock for", ofLeft:"left", navMenu:"Main menu", navHome:"Home", navMore:"More", hMorning:"Good morning", hEvening:"Good evening", hSalesToday:"Today’s sales (received)", hDelivered:"order(s) received", hNewToday:"New today", hMonth:"This month’s sales", hSeeDash:"Open dashboard →", hToDo:"To do", hSeeAll:"See all orders", hAllDone:"All done 👏 No pending order.", hNoOrders:"No order yet. Share your shop link below!", hStock:"Stock alerts", hStockGo:"Open stock", hSetup:"Get started with Daftar", hGo:"Do it", gsProduct:"Add your first product", gsLogo:"Add your shop logo", gsDelivery:"Set up delivery (fee or options)", gsOrder:"Get your first order", mDash:"Sales, profit, best sellers", mCust:"customer(s)", mDrv:"driver(s)", mSpace:"Shop, delivery, promos, team, subscription", mAdmin:"Subscribers management", oBack:"Orders", oMore:"More actions", oCustomer:"Customer", oCall:"Call", oItems:"Items", oPayDel:"Payment & delivery", eOrdersT:"No orders yet", eNoMatchT:"No results", eNoMatchX:"Try another word or filter.", eClear:"Clear filters", eNewOrder:"New order", eShareLink:"Copy shop link", eProdT:"Your catalogue is empty", eCustT:"No customers yet", eDrvT:"No drivers", eStockT:"Stock is empty", eMovesT:"No history yet", pSearch:"Search a product…", refreshed:"Refreshed ✓", offline:"Offline — check your connection before saving", dMoreCash:"Cash & follow-up", dMoreCost:"Costs & profit", dChartEmpty:"No received sales in this period yet.", dNew:"new", eOrdersX:"Add an order received by phone or WhatsApp, or share your shop link to get online orders.", pubSlogan:"Order in one click", kQ:"What type of business are you?", kHome:"Home seller / individual shop", kHomeX:"You sell from home on Instagram, Facebook or WhatsApp: start right now with Daftar.", kBiz:"Company, store or restaurant", kBizX:"Business with premises, staff or several branches: sign up for Daftar Matjari, coming soon.", kChange:"Change", kBack:"Back", wlTitle:"Daftar Matjari is coming soon 🚀", wlIntro:"The version for businesses: menu or catalogue, loyal customers, several branches and an app for your customers. Leave your details and we’ll contact you at launch.", wlBiz:"Business name", wlAct:"Activity", wlCity:"City", wlOwner:"Your name", wlPhone:"Phone / WhatsApp", wlBranches:"Number of branches", wlBranchesS:"branches", wlNote:"What you need", wlNotePh:"e.g. takeaway orders, delivery, loyalty card…", wlSend:"Join the waiting list", wlThanks:"Thank you, you’re on the list!", wlThanksX:"You are on the Daftar Matjari waiting list. We’ll contact you on WhatsApp at launch. Meanwhile, you can try Daftar for free.", wlTry:"Try Daftar meanwhile", wlErrBiz:"Enter the business name.", wlErrPhone:"Invalid phone number.", wlErrEmail:"Invalid email address.", act_shop:"Store / shop", act_restaurant:"Restaurant", act_cafe:"Café / bakery", act_supermarket:"Supermarket / grocery", act_beauty:"Beauty / salon", act_pharmacy:"Pharmacy", act_other:"Other", aWait:"Waiting list", wl_new:"New", wl_contacted:"Contacted", wl_converted:"Customer", wl_refused:"Not interested", wlDelQ:"Delete this sign-up?", wlEmpty:"No business signed up yet.", wlNoTable:"The waiting list is not enabled yet: run SQL update v23 in Supabase.", wlAdminHint:"Businesses interested in Daftar Matjari. Contact them on WhatsApp at launch.", pubDeliv:"Delivery", pubFrom2:"from", pubCodOk:"Cash on delivery", pubCliqOk:"CliQ / e-wallet accepted", pubProductsN:"products", pubShare:"Share", pubNew:"New", pubPromoB:"Deals", pubCatalog:"Our catalogue", pubShareProd:"Share this product on WhatsApp", pubInCart:"in cart", pubAdd:"Add to cart", pubSeeCart:"View cart →", pubAdded:"Added to cart ✓", copied:"Link copied ✓", vitSec:"My storefront (mini-site)", vitHint:"This is the page customers see when they open your link: add a nice cover, an introduction and your colour.", vitCoverPick:"Add a cover", vitCoverChange:"Change cover", vitCoverHint:"Tip: a wide photo of your products (landscape).", vitAbout:"Introduction (About)", vitAboutPh:"e.g. Homemade cakes baked with love in Amman 🍰 Order 24 h ahead.", vitColor:"Storefront colour", vitSee:"View my storefront", vitSaved:"Storefront saved ✓", prMore:"More photos", prMoreHint:"Up to 5 extra photos: shown as a gallery on the storefront.", prCompare:"Old price (struck through)", prCompareHint:"For a deal: enter the old, higher price. The storefront shows it struck through with a −% badge.", lpKicker:"Made for home sellers in Jordan", lpH1a:"SELL MORE.", lpH1b:"STRESS LESS.", lpSub:"Your online storefront, orders, stock and deliveries — in one simple app, in Arabic, English and French.", lpTrial:"{d} days free, then", lpPerMonth:"per month.", lpEmail:"Your email address", lpStart:"Start for free", lpNoCard:"No credit card. Ready in 5 minutes.", lpF1:"New order!", lpF2:"Sales this month", lpF3:"Out for delivery", lpWhoT:"For everyone selling from home", lpW1:"🍰 Cakes & sweets", lpW2:"👗 Clothes & abayas", lpW3:"💄 Beauty & perfume", lpW4:"💍 Accessories & jewellery", lpW5:"🧶 Handmade & decor", lpW6:"🐦 Pets & more", lpHowT:"How does it work?", lpS1:"Create your storefront", lpSx1:"Add your products with photos, prices and options. Pick your colour.", lpS2:"Share your link", lpSx2:"In your Instagram bio, on Facebook and WhatsApp.", lpS3:"Receive orders", lpSx3:"Customers order on their own. You track everything: delivery, payment, stock.", lpBlockT:"ONE LINK. ZERO DMs.", lpBlockX:"No more “how much?” and “is it available?” in private messages: customers see everything and order directly.", lpFeatT:"Everything you need", lpFt1:"Beautiful storefront", lpFx1:"Mini-site with photos, categories, deals and cart.", lpFt2:"Orders & WhatsApp", lpFx2:"Notifications, ready messages, tracking link for customers.", lpFt3:"Stock", lpFx3:"Colours, sizes, flavours: stock updates itself.", lpFt4:"Drivers", lpFx4:"Driver link and collected cash tracking.", lpFt5:"CliQ & cash", lpFx5:"CliQ payment with proof, or cash on delivery.", lpFt6:"Dashboard", lpFx6:"Sales, profit, best sellers.", lpPlan:"One simple plan", lpMonth:"month", lpI1:"Unlimited online storefront", lpI2:"Unlimited orders and customers", lpI3:"Stock and drivers management", lpI4:"Promo codes and PDF receipts", lpI5:"Arabic support on WhatsApp", lpFaqT:"FAQ", lpQ1:"Do I need to know how to build a website?", lpA1:"No. Add your products from your phone, Daftar builds the storefront for you.", lpQ2:"How do I pay the subscription?", lpA2:"By CliQ or bank transfer in Jordan, after the free trial.", lpQ3:"Do my customers need to install an app?", lpA3:"No. They just open your link and order.", lpQ4:"Can I stop anytime?", lpA4:"Yes, no commitment.", lpBizT:"Are you a company, store or restaurant?", lpBizX:"Daftar Matjari is coming soon: join the waiting list.", lpBizBtn:"Waiting list", lpDiscover:"Discover Daftar", pubShopNow:"Shop now", vitStyle:"Storefront style", vitClassic:"Classic", vitClassicX:"Soft and elegant", vitBold:"Magazine", vitBoldX:"Big titles, very visual", noteCustPh:"e.g. Happy birthday Sara", noteNeed:"Please fill in:", noteLbl:"Custom text asked to the customer", notePh:"e.g. Name to write on the cake", noteReq:"Required", noteHint:"The customer types her text when ordering (max 120 characters). It shows in the order with ✍️.", dueNeed:"Choose the delivery date.", dueSoon:"Order at least {d} day(s) ahead: choose a later date.", dayFull:"This day is fully booked 😔 Choose another date.", slotNeed:"Choose a time slot.", leadHint:"Order at least {d} day(s) ahead.", slotLbl:"Delivery time slot", vacClosed:"The shop is on holiday: orders reopen soon.", vacTitle:"Shop on holiday", vacDefault:"We are taking a few days off.", vacBack:"Orders reopen on", dispoSec:"Availability & time slots", dispoHint:"Don’t get overwhelmed: minimum notice, orders per day and delivery time slots.", leadLbl:"Minimum notice (days)", leadLblX:"0 = same day. E.g. 1 for cakes ordered the day before.", capLbl:"Max orders per day", capPh:"Unlimited", capLblX:"Beyond that, the date shows as “fully booked”.", slotsLbl:"Time slots", slotsHint:"Comma-separated. Leave empty if you don’t offer time slots.", dispoSaved:"Availability saved ✓", vacSec:"Holiday mode", vacHint:"Your storefront stays visible but nobody can order until the chosen date (included).", vacUntil:"until", vacMsg:"Message to customers", vacStart:"Turn on holiday mode", vacStop:"End holiday", vacOn:"Holiday mode on", vacNeedDate:"Choose the end date.", vacSaved:"Holiday mode on 🌴", vacEnded:"Welcome back! Orders are open again.", vacSellerNote:"customers see your storefront but can’t order.", rvTitle:"Customer reviews", rvThanks:"Thank you for your review! 💛", rvAsk:"How was your order?", rvPh:"A few words (optional)…", rvSend:"Send my review", rvTab:"Customer reviews", mRev:"Ratings and comments from your customers", rvN:"visible reviews", rvHint:"Customers rate their order from their tracking link once received. You can hide a review.", rvHide:"Hide", rvShow:"Show", rvShown:"Visible on storefront", rvHidden:"Hidden on storefront", rvEmptyT:"No reviews yet", rvEmptyX:"After a delivery, ask the customer for a review from the order (⭐ button).", rvNoTable:"Reviews are not enabled yet: run SQL update v27 in Supabase.", rvAskBtn:"Ask for a review on WhatsApp", rvAskMsg:"Hello {name} 😊 Thank you for ordering from {shop}! Your review helps us a lot: rate us in 10 seconds here ⭐", bcTitle:"Group message", bcHint:"Write a message, then send it customer by customer on WhatsApp (one tap each). Don’t send too often to avoid being blocked.", bcAud:"To whom?", bcAll:"All my customers", bcRecent:"Customers from last month", bcLoyal:"Loyal customers (3+ orders)", bcSleep:"No order for 2 months", bcCity:"Customers in a city", bcTpl:"Templates", bcT1:"🆕 New product", bcT2:"🏷️ Deal", bcT3:"🌴 Back from holiday", bcM1:"Hello {name} 🌸 Something new! Discover it in our shop:", bcM2:"Hello {name} 🎁 Special deal this week only! Grab it:", bcM3:"Hello {name} 😊 We’re back! Orders are open:", bcMsg:"Message", bcPh:"Write your message…", bcName:"{name} is replaced by the customer’s first name.", bcLink:"Add my shop link", bcPeople:"customers", bcSent:"sent", bcCopy:"Copy numbers", bcCopied:"Numbers copied ✓", bcSend:"Send", bcDone:"Sent", bcNone:"No customer with a WhatsApp number in this group.", bcClose:"Close", pxSec:"Facebook / Instagram Pixel", pxHint:"For your sponsored ads: Facebook measures visits, add-to-cart and orders on your storefront.", pxLbl:"Pixel ID", pxWhere:"Where to find it: Meta Business Suite ▸ Events Manager ▸ Data sources ▸ your pixel (a 15–16 digit number).", pxErr:"The pixel ID must have 10 to 20 digits.", pxSaved:"Pixel saved ✓", dVisits:"Storefront visits", dVisitsX:"link opens", dVisitsS:"visits", dConv:"Conversion rate", lgTerms:"Terms of use", lgPrivacy:"Privacy", lgUpdated:"Updated", rpTitle:"Exchanges & returns", rpHint:"Shown at the bottom of your storefront: reassures customers before they order.", rpPh:"e.g. Exchange within 3 days if unworn. Cakes cannot be returned or exchanged.", rpSaved:"Policy saved ✓", hpTab:"Help", mHelp:"FAQ and contact", hpTitle:"How can we help?", hpSub:"Answers to the most common questions. Otherwise, write to us.", hpSearch:"Search a question…", hpContact:"Need help?", hpContactX:"We answer in Arabic, French or English.", hp1q:"How do I share my shop?", hp1a:"Home ▸ “My shop link” ▸ Copy or Share on WhatsApp. Put this link in your Instagram bio and on Facebook: customers order on their own.", hp2q:"How do I add a product with photos and options?", hp2a:"Products ▸ + New product. Add the main photo, up to 5 more photos, price, category, then options (colour, size, extras) or a custom text.", hp3q:"How does stock work?", hp3a:"Stock ▸ + Add to stock. Stock is reserved when a customer orders, becomes sold when you send it for delivery, and comes back if the order is refused. Use “Adjust” for a purchase, return, loss or count.", hp4q:"How do I receive CliQ payments?", hp4a:"Settings ▸ Shop: enter your CliQ alias. The customer sees it, pays, then uploads the receipt screenshot, visible in the order (📎 Payment proof).", hp5q:"How do I work with a driver?", hp5a:"More ▸ Drivers ▸ + New driver, then send them their link. When you send an order for delivery, choose the driver: they confirm delivery and cash collected from their link.", hp6q:"How do I create a promo code?", hp6a:"Settings ▸ Promo codes ▸ + New code: percentage, fixed amount or free delivery, with minimum, end date and max uses.", hp7q:"How do I close my shop for a few days?", hp7a:"Settings ▸ Availability ▸ Holiday mode: choose the end date and a message. The storefront stays visible but orders are paused.", hp8q:"How do I pay my subscription?", hp8a:"Settings ▸ Subscription: transfer the amount by CliQ or bank transfer, then declare the payment. It is confirmed after checking.", exTab:"Expenses", mExp:"Supplies, packaging, ads… → net profit", exNew:"Expense", exEdit:"Edit expense", exCat:"Category", exAmount:"Amount", exDay:"Date", exLabel:"Details", exLabelPh:"e.g. Flour and sugar, supplier X", exErrAmt:"Enter an amount.", exSaved:"Expense saved ✓", exDelQ:"Delete this expense?", exTotal:"Expenses", exN:"expense(s)", exNet:"Net profit", exNetX:"Gross profit − expenses", exGrossX:"Received sales − cost price", exByCat:"By category", exSee:"View", exEmptyT:"No expenses this month", exEmptyX:"Record your supplies, packaging, ads… to know your real profit.", exNoTable:"Expenses are not enabled yet: run SQL update v28 in Supabase.", ex_stock:"Supplies / goods", ex_packaging:"Packaging", ex_ads:"Advertising", ex_delivery:"Delivery", ex_subscription:"Subscriptions", ex_tools:"Equipment", ex_other:"Other", card:"Card", cardPaid:"Paid by card", cardWait:"Card payment pending", cardRedirect:"Your order is saved. Pay now securely by card (Visa, Mastercard).", cardPayNow:"Pay by card", cardOpening:"Opening secure payment…", cardErr:"The card payment could not open. Try again or contact the shop.", cardSec:"Card payment (PayTabs)", cardHint:"Customers pay by Visa / Mastercard on the secure PayTabs page; money goes to your PayTabs account. A PayTabs Jordan merchant account is required.", cardOn:"Offer card payment on my storefront", cardProfile:"PayTabs Profile ID", cardKey:"PayTabs Server Key", cardKeySaved:"saved", cardKeyHint:"The key is kept safe on the server: it is never shown again, even to you. Leave empty to keep it.", cardIncomplete:"The Profile ID or Server Key is missing: card won’t show on the storefront yet.", cardProfErr:"The Profile ID contains digits only.", cardSaved:"Card payment saved ✓", shipSec:"Delivery company", shipNone:"— None —", shipRef:"Parcel tracking number", shipTrack:"Track parcel", shipOther:"Other carrier", crBtn:"Carrier", crTitle:"Send to carrier", crHint:"For pending and out-for-delivery orders: export the list for your delivery company (Aramex, SMSA…) or print labels to stick on parcels.", crCount:"Orders included", crCsv:"Export (Excel)", crLabels:"Print labels", crApi:"Automatic sending to the carrier (API) will be enabled once you have a business account with them.", crPcs:"piece(s)", crCod:"To collect:", cardKeyErr:"Invalid Server Key: copy it from PayTabs › Developers › Key management (it starts with S). It is not your password.",cliqWallet:"CliQ / e-wallet", cliqWalletHint:"From your bank or e-wallet app: choose “CliQ transfer” and paste this alias.", cliqWalletSeller:"Your alias can be linked to your bank or your e-wallet (Zain Cash, Orange Money…). Customers can pay from any bank or wallet.",close:"Close", qrBtn:"QR code", qrTitle:"Your shop QR code", qrHint:"Print it on your bags, boxes and cards: customers scan it with their camera and land right on your shop.", qrScan:"Scan to order", qrPng:"Download image", qrPrint:"Print 12 stickers", rulesSec:"Minimum & free delivery", minLbl:"Minimum order amount", minHint:"Empty = no minimum. Based on products, delivery excluded.", fzLbl:"Free delivery by city / area", fzHint:"e.g. free in Abdoun from 20 JOD. Enter 0 for always-free delivery in that zone.", fzAll:"Whole city", fzFrom:"Free from", fzAdd:"Add a zone", fzNone:"No zone yet.", rulesSaved:"Rules saved ✓", minNote:"Minimum order: {m} JOD — add {r} JOD more.", minErr:"The minimum order amount is not reached.", zoneNote:"Free delivery to your area from {m} JOD.", zoneOk:"Free delivery to your area 🎉", pubZones:"Free delivery in some areas", pubMin:"Minimum", giftOn:"🎁 It’s a gift", giftTo:"Recipient’s name", giftPhone:"Recipient’s phone", giftMsg:"Card message", giftMsgPh:"e.g. Happy birthday ❤️", giftHide:"Don’t show the price to the recipient", giftCodWarn:"Gift without price: pay by CliQ / e-wallet or card, the recipient must not pay anything.", giftTitle:"Gift order", giftFor:"For", giftNoPrice:"Hide the price", giftPrint:"Print gift card", giftSlip:"Package contents", reorder:"Order again", reorderOk:"Your previous order was added to the cart. Check it, then send.", reorderSkip:"Some products are no longer available or must be chosen again.", tiktok:"TikTok link", ttPxLbl:"TikTok pixel ID", ttPxWhere:"Where: TikTok Ads Manager › Tools › Events › Web › your pixel (e.g. C4ABC123DEF456).", ttPxErr:"Invalid TikTok pixel ID (letters and digits only).", moreSale:"More selling options", preLbl:"📅 Pre-order: available from", preHint:"Customers can order now, for a date from this day on.", untilLbl:"⏳ Limited edition: on sale until", untilHint:"The product disappears from the shop after this date.", tiersLbl:"📦 Bundles: unit price by quantity", tiersHint:"e.g. from 3 pieces → 9 JOD each. The price drops automatically in the cart.", tierFrom:"From", tierPcs:"pcs →", tierEach:"JOD / piece", tierAdd:"Add a tier", videoLbl:"🎬 Video (YouTube, TikTok, Instagram or Facebook link)", videoErr:"Invalid video link: it must start with https://", bPre:"Pre-order", bUntil:"Until", bPack:"Bundle", preFrom:"Available from", untilTxt:"On sale until", packEach:"each", watchVideo:"Watch the video", preNeed:"Pre-order: choose a date from {d}.", packLine:"bundle price", loySec:"Loyalty card", loyHint:"Reward loyal customers: after X delivered orders, the next one gets the reward automatically (not combined with a promo code).", loyOn:"Turn on the loyalty card", loyN:"Number of delivered orders", loyKind:"Reward", loyPct:"% off", loyAmt:"Amount off (JOD)", loyFree:"Free delivery", loyVal:"Value", loySaved:"Loyalty card saved ✓", loyErr:"Check the number (2 to 50) and the value.", loyChip:"Loyalty: {r} after {n} orders", loyReward:"Loyalty reward", loyReady:"🎉 Your loyalty reward will be applied to this order.", loyLeft:"💝 {k} more delivered order(s) to get: {r}.", loyGot:"🎉 Loyalty reward applied!", loyCard:"Loyalty card", rPct:"−{v}%", rAmt:"−{v} JOD", rFree:"free delivery", catBtn:"Instagram catalog", catDone:"{n} product(s) exported — products without a photo are skipped. Import the file in Meta Commerce Manager › Catalog › Data sources.", cfSec:"Fake orders", cfHint:"Online orders from a new customer paid on delivery are marked “To confirm”. Send her a WhatsApp message before preparing.", cfOn:"Mark new customers’ orders as “To confirm”", cfTag:"To confirm", cfBanner:"New customer, cash on delivery: confirm the order before preparing it.", cfAsk:"Ask for confirmation", cfDone:"Order confirmed", cfOk:"Confirmed", cfSaved:"Setting saved ✓", cfMsg:"Hello {n}, we received your order #{no} from {s} ({t} JOD). Please reply “yes” to confirm it 🙏", phoneJo:"Invalid number: a Jordanian mobile starts with 077, 078 or 079 (10 digits). For a foreign number, start with +.", pubConfirmTip:"To get your order prepared faster, confirm it on WhatsApp 👇", dmSec:"Custom domain name", dmHint:"e.g. rana-sweets.com: customers type your own address and land on your shop.", dmLbl:"Your domain (without https://)", dmErr:"Invalid domain (e.g. rana-sweets.com).", dmTaken:"This domain is already used by another shop.", dmSaved:"Domain saved ✓", dmSteps:"1. Buy the domain (Namecheap, GoDaddy…). 2. Save it here. 3. Send it to Daftar support: we activate it and tell you the 2 DNS settings to copy at your provider.", dmSend:"Send to support", dmMail:"New domain to activate", rpBtn:"Monthly report", rpTitle:"Monthly report", rpMonth:"Month", rpPrint:"Print / PDF", rpWa:"Send on WhatsApp", rpMail:"Send by email", rpReady:"📄 Your {m} report is ready", rpOpen:"See the report", rpSales:"Sales (delivered)", rpOrders:"Orders received", rpDelivered:"Delivered", rpRefused:"Refused", rpAvg:"Average basket", rpGross:"Gross profit", rpExp:"Expenses", rpNet:"Net profit", rpNewC:"New customers", rpVisits:"Shop visits", rpConv:"Conversion", rpTopP:"Top products", rpTopC:"Best customers", rpExpCat:"Expenses by category", rpVs:"vs previous month", rpNone:"No data this month.", rpGen:"Generated by Daftar on", aiBtn:"Write with AI", aiBusy:"Writing…", aiLimit:"Daily limit reached (30 descriptions). Try again tomorrow.", aiFallback:"Automatic suggestion (AI is not activated yet).", aiDone:"Description suggested ✓ — read it and edit if needed.", dash:"Dashboard", dToday:"Today", d7:"7 days", d30:"30 days", dMonth:"This month", dPrevMonth:"Last month", dYear:"This year", dSales:"Delivered sales", dOrders:"Orders received", dAvg:"Average basket", dRefuse:"Refusal rate", dVsPrev:"vs previous period", dCollected:"Collected", dToCollect:"To collect", dInProgress:"In progress (pending + delivery)", dChart:"Delivered sales per day", dChartM:"Delivered sales per month", dTopProducts:"Best-selling products", dTopCustomers:"Top customers", dTopAreas:"Cities", dQty:"Qty", dAmount:"Amount", dOrdersN:"orders", dNone:"No delivered sales in this period yet.", dOnline:"Online orders", dDeliveryFees:"incl. delivery", dTable:"Show table", orders:"Orders", customers:"Customers", space:"Settings", adminTab:"Admin", all:"All",
    search:"Search a name, phone or area…",
    newOrder:"New order", newCustomer:"New customer", editCustomer:"Edit customer",
    toShipping:"Send for delivery", toDelivered:"Mark received", back:"Step back",
    wa:"Notify on WhatsApp", del:"Delete", confirmDel:"Delete this order?", yes:"Yes, delete", no:"Cancel",
    customer:"Customer", existing:"Choose a customer", addNew:"+ New customer", name:"Name", phone:"Phone", area:"Area", city:"City", chooseCity:"Choose the city", chooseArea:"Choose the area", otherArea:"Other area…", otherCity:"Other city…", typeArea:"Type the area name", typePlace:"Type the city and area", errCity:"Choose the delivery city and area.",
    products:"Products", product:"Product", qty:"Qty", price:"Price", addLine:"+ Add a product",
    delivery:"Delivery fee", payment:"Payment", cod:"Cash on delivery", cliq:"CliQ", due:"Delivery date", note:"Note",
    total:"Total", save:"Save", cancel:"Cancel",
    errCust:"Choose a customer or enter their name and phone number.", errItems:"Add at least one product with a price.",
    ordersN:"orders", spent:"spent", last:"Last", noOrders:"No orders yet. Tap “New order”.",
    noMatch:"No orders in this view.", noCustomers:"No customers yet. They are added when you create an order.",
    viewOrders:"View their orders", edit:"Edit",
    saved:"Order saved", updated:"Status updated", deleted:"Deleted", custSaved:"Customer saved",
    err:"Saving failed. Check your connection and try again.",
    today:"Today", tomorrow:"Tomorrow", cur:"JOD", filtered:"Filtered by", clear:"Show all",
    settings:"Shop settings", shopName:"Shop name", facebook:"Facebook link", instagram:"Instagram link",
    waNum:"Shop WhatsApp number", cliqAlias:"My CliQ alias (so customers can pay me)",
    linksHint:"Paste the full link or just the account name (@...).", profileSaved:"Settings saved",
    commSec:"Daftar commission", commIntro:"Daftar takes a commission on the month’s received orders.", rate:"Rate",
    month:"Month", salesDelivered:"Received sales", ordersCount:"orders", commDue:"Commission due", paidAmt:"Already paid",
    remaining:"Left to pay", payHow:"Pay by CliQ to the alias", payIban:"Or by bank transfer", copy:"Copy", copied:"Copied",
    payRef:"Transfer reference (optional)", iPaid:"I have paid", paidOk:"Payment declared. It will be checked.",
    nothingDue:"Nothing to pay for this month.", history:"My payments", noPayments:"No payments.",
    notConfigured:"The Daftar payment account is not set up yet.",
    stPending:"To check", stConfirmed:"Confirmed", stRejected:"Rejected",
    setupTitle:"Set up your shop", setupIntro:"3 quick steps. You can change everything later in “Settings”.",
    step:"Step", of:"of", stLang:"Choose your language", stShop:"Your shop", stLinks:"Social media and payment",
    next:"Next", prev:"Back", start:"Start", errShop:"Enter at least the shop name.", welcome:"Welcome", optional:"optional",
    login:"Log in", signup:"Create account", email:"Email", password:"Password", passwordHint:"At least 6 characters",
    forgot:"Forgot password?", sendReset:"Send the link", resetSent:"A reset link was sent to your email.",
    checkEmail:"Account created. Open the confirmation email, then come back to log in.",
    newPassword:"New password", setPassword:"Change password", passwordChanged:"Password changed.",
    authFail:"Wrong email or password.",notConfirmed:"Email not confirmed yet. Open the link you received by email, then log in again.", authTagline:"Your orders and customers in one place.",
    logout:"Log out", account:"Account",
    configMissing:"The app is not connected to Supabase yet. Open config.js and paste your project address and key (guide, step 3).",
    adminTitle:"Daftar admin", recvSec:"Commission receiving account", bank:"Bank", chooseBank:"Choose a bank",
    holder:"Account holder", iban:"IBAN", ibanHint:"Jordanian format: JO + 28 characters (30 in total).",
    ibanErr:"Invalid IBAN. Check the 30 characters.", adminCliq:"Receiving CliQ alias", rateLbl:"Commission rate (%)",
    rateErr:"The rate must be between 0 and 50%.", sellersSec:"Sellers and commissions", shop:"Shop", declared:"Declared",
    confirmedAmt:"Confirmed", paysSec:"This month’s payments", confirm:"Confirm", reject:"Reject",
    checkBank:"Check your account received it before confirming.", unnamed:"Unnamed shop", noSellers:"No sellers registered yet.",
    products:"Products", newProduct:"New product", editProduct:"Edit product", description:"Description", photo:"Photo",
    choosePhoto:"Choose a photo", changePhoto:"Change photo", available:"Available", hidden:"Hidden", hide:"Hide", show:"Show",
    noProducts:"No products yet. Add your products with a photo and price: your customers can then order by themselves.",
    productSaved:"Product saved", confirmDelProduct:"Delete this product?", errProduct:"Enter the product name and price.",
    uploading:"Uploading photo…", photoErr:"The photo could not be uploaded. Try another image.",
    shopLink:"My shop’s order link", shopLinkHint:"Put this link in your Instagram bio, on Facebook and send it on WhatsApp: customers order by themselves.",
    open:"Open", shareWa:"Share on WhatsApp", slugLbl:"My shop address", slugHint:"Lowercase letters, digits and dashes (3 to 40).",
    slugErr:"Invalid address: lowercase letters, digits and dashes only (3 to 40).", slugTaken:"This address is already taken. Choose another one.",
    defaultFee:"Standard delivery fee (JOD)", fromCatalog:"+ Add from my products", online:"Online", newOnline:"New online order!",
    pubOrder:"Order", pubYourOrder:"Your order", pubItems:"item(s)", pubSubtotal:"Subtotal", pubFee:"Delivery", pubYourInfo:"Your details",
    pubSend:"Send order", pubSending:"Sending…", pubPickOne:"Choose at least one product.", pubNameErr:"Enter your name.", pubPhoneErr:"Enter a valid phone number.",
    pubThanks:"Thank you! Your order has been sent.", pubOrderNo:"Order no.", pubWillContact:"The shop will contact you to confirm.",
    pubWaSeller:"Send my order on WhatsApp", pubAgain:"Place another order", pubNotFound:"This shop cannot be found. Check the link.",
    pubTooMany:"Too many orders in a short time. Try again in a few minutes.", pubEmpty:"This shop has no products online yet.",
    pubPayCliq:"CliQ payment to alias", pubPowered:"Orders managed with Daftar", pubDateErr:"Invalid delivery date.",
    refused:"Refused", drivers:"Drivers", newDriver:"New driver", editDriver:"Edit driver", driver:"Driver", noDriver:"No driver",
    chooseDriver:"Choose the driver", confirmShip:"Confirm dispatch", sendDriver:"Send to driver", address:"Detailed address", addressPh:"Street, building, floor…",
    toPending:"Back to pending", reason:"Reason", collected:"Collected by driver", noDrivers:"No drivers yet. Add your drivers: each gets a link to see their deliveries and confirm “Received” or “Refused”.",
    driverLink:"Driver link", sendLink:"Send link on WhatsApp", newLink:"New link", newLinkOk:"New link created. The old one no longer works.",
    inDelivery:"out for delivery", cashToSettle:"Cash to collect from driver", settle:"Cash received", settled:"Cash marked as received", driverSaved:"Driver saved",
    confirmDelDriver:"Delete this driver?", errDriver:"Enter the driver’s name.",
    drvTitle:"My deliveries", drvFor:"Driver", drvNone:"No deliveries in progress.", drvToCollect:"To collect", drvPaidCliq:"Paid by CliQ", drvCall:"Call",
    drvDelivered:"Received ✓", drvRefused:"Refused ✗", drvCash:"Amount collected (JOD)", drvReason:"Reason for refusal", drvConfirm:"Confirm",
    drvReasons:"Customer absent|Customer refused|Address not found|Phone unreachable", drvDone:"Done today", drvTotal:"Total collected today",
    drvRefresh:"Refresh", drvBadLink:"This link is no longer valid. Ask the shop for a new link.", drvSaved:"Saved", drvOpenMap:"Map",
    payPaid:"Already paid ✓", payCod:"Pay on delivery", payCliqWait:"CliQ: payment pending", markPaid:"Mark paid", markUnpaid:"Mark unpaid",
    alreadyPaid:"Already paid (CliQ or other)", prodFee:"Delivery fee for this product (JOD)", prodFeeHint:"Leave empty to use the shop’s standard fee.", deliveryShort:"Delivery",freeDelivery:"Free",
    subSec:"My subscription",adminFree:"Manager account: no subscription to pay ✓", perMonth:"/ month", subTrial:"Free trial until", subActive:"Subscription active until", subGrace:"Subscription expired on", subLate:"Subscription expired since",
    subPendingApproval:"Waiting for approval by Daftar", subSuspended:"Shop suspended", duration:"Duration", monthsN:"month(s)", payRefLbl:"Reference to write in the transfer note",
    bannerPending:"Your shop is waiting for approval by Daftar. Your customer link will be active once approved.",
    bannerSoon:"Your subscription ends on", bannerSoon2:"Pay now to keep your shop link running.",
    bannerGrace:"Your subscription has expired. Your shop link will be suspended in a few days: pay to keep it active.",
    bannerLate:"Subscription expired: your shop link is suspended. Pay to reactivate it.", bannerSuspended:"Your shop is suspended. Contact Daftar.",
    payNow:"Pay my subscription", pubClosed:"This shop is temporarily unavailable.", errWa:"Enter the shop’s WhatsApp number.",
    waTaken:"This WhatsApp number is already used by another shop.", subPaidOk:"Payment declared. Your subscription will be extended after verification.",
    sellersSub:"Shops", stToApprove:"To approve", stTrial:"Trial", stActive:"Active", stLate:"Unpaid", stGrace:"Late", stSuspended:"Suspended",
    approve:"Approve", suspend:"Suspend", reactivate:"Reactivate", addMonth:"+1 free month", dupWarn:"⚠️ Possible duplicate of", paidUntil:"Paid until",
    orders30:"orders (30 d)", pendingPay:"Payment to check", subSettings:"Subscription", priceLbl:"Monthly price (JOD)", trialLbl:"Free trial (days)",
    graceLbl:"Grace period (days)", sellerUpdated:"Shop updated", paysAll:"Subscription payments", openShop:"View shop", optSec:"Options & extras", optPhoto:"Choice photo", dOptsSec:"Delivery options", dOptsHint:"The customer chooses (e.g. Standard – next day 3 JOD, Express – same day 5 JOD). With no options, the usual delivery fee applies.", dOptName:"e.g. Standard – next day", dOptAdd:"+ Add option", dOptsSaved:"Delivery options saved", deliveryMode:"Delivery", chooseDelivery:"Choose delivery", cliqPayTitle:"Pay with CliQ", cliqPayTo:"Transfer the amount to the CliQ alias:", cliqAmount:"Amount to transfer", proofLbl:"Payment proof (receipt screenshot)", proofPick:"Add screenshot", proofChange:"Change", proofErr:"Add the CliQ receipt screenshot to confirm payment.", proofView:"📎 Payment proof", proofUploadErr:"Could not upload the screenshot. Try again.", optHint:"E.g. cage colour (customer picks one) or paid extras (food, flowers, sawdust…).", addChoiceGroup:"+ Choice (e.g. colour)", addExtrasGroup:"+ Paid extras", gOne:"Required choice (one)", gOpt:"Optional choice (one)", gMany:"Optional extras", choiceName:"Choice", extraPrice:"Extra price", addChoice:"+ Add", delGroup:"Delete group", phColor:"Cage colour", phExtras:"Extras", phChoice:"e.g. Yellow", phExtra:"e.g. Food", pubChoose:"Choose", pubFrom:"From", pubAddToOrder:"Add to order", optMissing:"Please choose:", optNone:"None", optChoose:"Choose", optAddExtra:"+ Add an extra…", supLbl:"Extra", bellTitle:"New orders", stLabA:"Attribute 1", stLabB:"Attribute 2", stLabAPh:"e.g. Colour, Flavour, Scent", stLabBPh:"e.g. Size, Weight, Volume", stLabHint:"Pick words that fit your product: a cake → Flavour / Size; clothing → Colour / Size. Customers will see these words.", stValsHint:"Separate values with commas to create all combinations at once (e.g. dark chocolate, white chocolate — small, large). Leave empty if not used.", stChoose:"Choose", stock:"Stock", stTitle:"Stock management", stRef:"Ref.", stFamily:"Family", stArticle:"Item", stColor:"Colour", stSize:"Size", stIn:"Qty bought", stSold:"Qty sold", stRes:"Reserved", stAvail:"Available", stNew:"+ Add to stock", stBuy:"+ Purchase", stBuyQ:"Purchased quantity to add", stEdit:"Edit", stDel:"Delete", stDelQ:"Delete this stock line?", stEmpty:"No stock yet. Add your purchases: pick the product, colours and sizes, and the quantity bought.", stProduct:"Product (from catalogue)", stColors:"Colours", stSizes:"Sizes", stMultiHint:"Separate with commas to create all combinations at once (e.g. red, blue — S, M, L). Leave empty if no colour / size.", stQtyEach:"Quantity bought (for each line)", stSaved:"Stock saved", stNoProducts:"First add your products in “Products”.", stExport:"Export (Excel)", stSearch:"Search ref., item, colour…", stKTotal:"Items", stKStock:"Pieces available", stKLow:"Low stock", stKOut:"Sold out", stLowHint:"Reserved = pending orders. It becomes “sold” on confirmation (out for delivery) and returns to stock if the order is refused.", stDup:"This combination already exists for this product.", stChooseColor:"Choose colour", stChooseSize:"Choose size", stPickVariant:"Please make your choice first.", mySettings:"Settings", stockLbl:"Quantity in stock", stockHint:"Leave empty for unlimited. Stock goes down with each online order and back up if it is refused.", stockShort:"Stock", outOfStock:"Sold out", lowStock:"Almost sold out", leftN:"Only", lowStockBanner:"⚠️ Low stock:", qtyPh:"Qty", outErr:"Sorry, the requested quantity is no longer available. The page was refreshed.", langLbl:"Language", logoLbl:"Shop logo", logoPick:"Change logo", logoSaved:"Logo saved", accountMenu:"My account", newTag:"New", notifSec:"Notifications", notifHint:"Get a notification on this phone for every new order, even when the app is closed.", notifOn:"On for this device ✓", notifOff:"Off for this device", notifEnable:"🔔 Turn on notifications", notifDisable:"Turn off", notifDenied:"Notifications are blocked: allow them for this site in your browser settings.", notifUnsupported:"This browser does not support notifications.", notifIos:"On iPhone: first add Daftar to the Home Screen (Share ▸ Add to Home Screen), then open it from the icon.", notifDone:"Notifications on", notifErr:"Could not turn on", notifPushSvc:"The phone’s push service did not respond. Use Google Chrome (not Brave or Mi Browser), make sure Chrome notifications are allowed in phone settings and Google Play Services is up to date, then try again.", choiceLbl:"Choice", chooseSup:"Choose the extra", chooseChoice:"Choose", optRequired:"required", optsLbl:"Options", optsCount:"choices", delSeller:"Delete", delSellerQ:"Permanently delete this shop and all its data (orders, customers, products, drivers, payments)? This cannot be undone.", delSellerYes:"Yes, delete", sellerDeleted:"Shop deleted",
    aDash:"Dashboard", aSellers:"Subscribers", aPays:"Payments", aSettings:"Settings", kTotal:"Registered shops", kPaying:"Paying subscribers",
    kTrial:"On trial", kToApprove:"To approve", kLate:"Late / unpaid", kSusp:"Suspended", kMonthRev:"Collected this month", kTotalRev:"Collected in total",
    kMrr:"Expected monthly revenue", kPending:"Payments to check", endingSoon:"Trials or subscriptions ending within 7 days", nothingSoon:"None in the next 7 days.",
    lateList:"Late shops", noneLate:"No late shops.", details:"Details", hide2:"Hide", exportCsv:"Export (Excel/CSV)",
    lastOrder:"Last order", lastLogin:"Last login", joined:"Joined", sales30:"Delivered sales (30 d)", totalPaid:"Total paid",
    productsN:"products", customersN:"customers", driversN:"drivers", ordersTotal:"orders in total", never:"never", allSt:"All",
    contactUs:"Contact us", contactHint:"A question or a problem? The Daftar team will answer you.", writeEmail:"Send an email",
    sellersCount:"sellers", totalDue:"Total commissions", loading:"Loading…"
  },
  ar: {
    brand:"متجرك الإلكتروني", pending:"قيد الانتظار", shipping:"قيد التوصيل", delivered:"تم الاستلام",
    costLbl:"سعر الشراء (التكلفة)", costHint:"خاص: لا تراه الزبونات أبداً. يُستعمل لحساب هامش الربح والأرباح.", marginLbl:"الهامش", dProfit:"الربح الإجمالي", dCost:"تكلفة الشراء", dMargin:"نسبة الهامش", dProdSales:"مبيعات المنتجات (بدون التوصيل)", dTopProfit:"المنتجات الأكثر ربحاً", dNoCost:"منتج بدون سعر شراء: الربح غير مكتمل.", dAddCost:"إكمال", dProfitHint:"الربح = مبيعات المنتجات المسلّمة − سعر شرائها. أجرة التوصيل غير محسوبة.", prSec:"أكواد الخصم والعروض", prFree:"توصيل مجاني ابتداءً من (د.أ)", prFreeHint:"اتركيها فارغة للإيقاف. مثلاً: 20 ← توصيل مجاني لكل طلب بقيمة 20 د.أ أو أكثر.", prNew:"+ كود جديد", prCode:"الكود", prKind:"النوع", kPercent:"خصم ٪", kAmount:"مبلغ ثابت (د.أ)", kFree:"توصيل مجاني", prValue:"القيمة", prMin:"الحد الأدنى للطلب (د.أ)", prEnds:"صالح حتى", prMax:"أقصى عدد استعمال", prUsed:"مستعمل", prOn:"تفعيل", prOff:"إيقاف", prSaved:"تم حفظ الكود", prDupe:"هذا الكود موجود مسبقاً.", prBadCode:"الكود: من 3 إلى 20 حرفاً أو رقماً بالإنجليزي، بدون مسافات (مثلاً RAMADAN10).", prNone:"لا يوجد كود بعد.", prUnlimited:"غير محدود", pubPromo:"كود الخصم", pubApply:"تطبيق", pubRemove:"إزالة", pubDiscount:"الخصم", pubPromoBad:"الكود غير صحيح.", pubPromoExpired:"انتهت صلاحية هذا الكود.", pubPromoUsed:"هذا الكود لم يعد متاحاً.", pubPromoMin:"هذا الكود صالح ابتداءً من", pubFreeFrom:"🎁 توصيل مجاني ابتداءً من", pubFreeLeft:"باقي", pubFreeLeft2:"للحصول على توصيل مجاني", pubFreeOk:"🎁 التوصيل مجاني!", dDiscounts:"منها خصومات", trkNotFound:"لم يتم العثور على الطلب. تحقّقي من الرابط.", trkS1:"تم استلام الطلب", trkS2:"قيد التوصيل", trkS3:"تم التسليم", trkS3r:"لم يتم التسليم", trkH1:"طلبك قيد التحضير", trkH2:"طلبك في الطريق إليك 🚚", trkH3:"تم تسليم طلبك ✓", trkH3r:"لم يتم تسليم الطلب", trkContact:"تواصلي مع المتجر", trkShop:"زيارة المتجر", trkAuto:"هذه الصفحة تتحدّث تلقائياً.", trkLink:"رابط تتبّع طلبك", trkOpen:"تتبّع طلبي", trkSave:"احتفظي بهذا الرابط لمتابعة طلبك في أي وقت.", trkMine:"طلباتي", trkCopy:"🔗 رابط التتبّع", trkCopied:"تم نسخ رابط التتبّع", catLbl:"الفئة", catPh:"مثلاً: كيك، بيجامات، أطفال…", catHint:"المنتجات من نفس الفئة تظهر مجمّعة في متجرك.", catAll:"الكل", catOther:"أخرى", pubSearch:"ابحثي عن منتج…", pubNoMatch:"لا يوجد منتج مطابق.", rcTitle:"إيصال", rcTo:"الزبونة", rcUnit:"سعر الوحدة", rcSub:"المجموع الفرعي", rcPaid:"مدفوع", rcToPay:"غير مدفوع", rcThanks:"شكراً لطلبك!", rcBtn:"🧾 إيصال", rcBtnPub:"🧾 تحميل الإيصال (PDF)", tmSec:"الفريق", tmHint:"ادعي شخصاً (أختك، شريكتك…) بإيميله. يسجّل حساباً في دفتر بنفس الإيميل فيصل إلى الطلبات والزبائن والمنتجات والمخزون والمندوبين. أنتِ فقط تقدرين تعدّلي الإعدادات والاشتراك والفريق.", tmEmail:"إيميل الشخص", tmAdd:"دعوة", tmJoined:"انضمّ ✓", tmWaiting:"الدعوة بالانتظار", tmRemove:"إزالة", tmRemoveQ:"إزالة هذا الشخص؟ سيفقد الوصول فوراً.", tmNone:"لا يوجد أحد في الفريق بعد.", tmAdded:"تم حفظ الدعوة", tmBadEmail:"الإيميل غير صحيح.", tmDup:"هذا الشخص مدعو مسبقاً.", tmSelf:"هذا إيميلك أنتِ.", tmShare:"إرسال الدعوة", tmMsg:"مرحبا! أضفتك لفريق متجري على دفتر. سجّلي حسابك بهذا الإيميل:", tmStaffOf:"عضو في الفريق", tmStaffNote:"أنتِ جزء من فريق هذا المتجر. إعدادات المتجر تديرها صاحبته.", tmConflict:"توجد دعوة لإيميلك، لكن حسابك عنده متجر خاص به.", imBtn:"📥 استيراد (Excel)", imTitle:"استيراد المنتجات من Excel", imIntro:"أضيفي أو حدّثي كل منتجاتك دفعة واحدة من ملف Excel (‎.xlsx) أو CSV. المنتجات الموجودة (بنفس الاسم) يتم تحديثها.", imCols:"الأعمدة المعروفة:", imColsList:"المنتج/الاسم (إجباري)، السعر، سعر الشراء، الفئة أو العائلة، الوصف، أجرة التوصيل، متوفر، المرجع، اللون/النكهة، المقاس، الكمية المشتراة (أو الكمية في المخزون). أسماء الأعمدة بالفرنسي والإنجليزي تعمل أيضاً.", imTemplate:"تحميل النموذج", imPick:"اختيار الملف", imProducts:"منتج", imNew:"جديد", imUpd:"تم تحديثه", imStock:"سطر مخزون", imSkipped:"سطر متجاهل", imNoPrice:"منتج جديد بدون سعر: سيُنشأ مخفياً، أضيفي السعر قبل إظهاره.", imErrRows:"أسطر بدون اسم منتج:", imUpdShort:"تحديث", imNewShort:"جديد", imOther:"ملف آخر", imGo:"استيراد", imRunning:"جارٍ الاستيراد…", imDone:"تم الاستيراد", imFailed:"عنصر لم يتم استيراده.", imEmpty:"لم يتم العثور على منتجات في هذا الملف.", imNoHeader:"لم يتم العثور على عمود «المنتج» أو «الاسم». استعملي النموذج.", imReadErr:"تعذّرت قراءة الملف. احفظيه بصيغة ‎.xlsx أو ‎.csv.", stTabList:"📦 المخزون", stTabMoves:"🕘 السجل", stKPhys:"الموجود فعلياً (عندك)", stKVal:"قيمة المخزون (الشراء)", stKSale:"قيمة البيع", stNoCost:"صنف بدون سعر شراء: قيمته غير محسوبة.", stLowHint2:"الموجود فعلياً = ما عندك في البيت (المتوفّر + المحجوز). المحجوزة = طلبات بالانتظار: تصبح «مباعة» عند التأكيد وترجع للمخزون إذا رُفض الطلب. اضغطي «مخزون منخفض» أو «نفدت» للتصفية.", stShowAll:"عرض الكل", stNoMatch:"لا يوجد صنف مطابق.", stLost:"تالف/مفقود", stPhys:"الموجود فعلياً", stPhysHint:"ما عندك فعلياً = المشتراة ± التصحيحات − المباعة − التالفة", stAlertS:"حد التنبيه", stAdjCol:"تصحيحات الجرد", stAvailS:"متوفّر", stSoldS:"المباعة", stInS:"المشتراة", stAdj:"تعديل الكمية", mvPurchase:"شراء مستلم", mvReturn:"إرجاع من زبونة", mvLoss:"تالف / مفقود", mvCount:"تصحيح الجرد", adjCounted:"الكمية التي عدّيتها (الموجودة فعلياً)", adjQtyIn:"الكمية المستلمة", adjQtyRet:"الكمية المرجّعة", adjQtyLoss:"الكمية التالفة أو المفقودة", adjWhy:"السبب", adjHPurchase:"بضاعة اشتريتيها واستلمتيها: تُضاف الكمية للمخزون.", adjHReturn:"قطعة تم توصيلها ورجعت بحالة جيدة: تُطرح من المبيعات وترجع للمخزون.", adjHLoss:"قطعة مكسورة أو تالفة أو منتهية أو ضائعة: تخرج من المخزون بدون بيع.", adjHCount:"عدّيتي القطع: اكتبي العدد الحقيقي، ودفتر يحسب الفرق لوحده.", adjNote:"ملاحظة", adjNPurchase:"مثلاً: المورد، رقم الفاتورة…", adjNReturn:"مثلاً: طلب #120، المقاس صغير", adjNLoss:"مثلاً: وقعت، انتهت صلاحيتها", adjNCount:"مثلاً: جرد آخر الشهر", stHistItem:"🕘 السجل", adjErrQty:"اكتبي كمية صحيحة.", adjErrRet:"غير ممكن: الكمية المباعة حالياً", adjErrLoss:"غير ممكن: الكمية الموجودة حالياً", mvOrder:"طلب", mvReserved:"محجوزة", mvSold:"مباعة (مؤكَّد)", mvOrderDel:"محذوف ← رجعت للمخزون", mvBack:"مرفوض ← رجعت للمخزون", mvInitial:"مخزون أولي", mvEdit:"تعديل", mvDelete:"سطر محذوف", mvAuto:"تلقائي", mvSystem:"—", mvSearch:"ابحثي بالمنتج، رقم الطلب، الملاحظة…", mvAll:"كل الحركات", mvOrders:"الطلبات", mvDate:"التاريخ", mvAfter:"الموجود بعدها", mvWhy:"السبب", mvBy:"بواسطة", mvHint:"كل تغيير في المخزون يُسجَّل هنا: الطلبات، المشتريات، الإرجاعات، التالف والجرد.", mvNoTable:"السجل غير مفعّل بعد: شغّلي تحديث SQL رقم v22 في Supabase.", mvEmpty:"لا توجد حركات بعد.", stAlertLbl:"حد التنبيه (مخزون منخفض)", stEditQtyHint:"لتغيير الكميات استعملي «تعديل الكمية»: هكذا تُحفظ كل حركة في السجل مع سببها.", stAlertHint:"تنبيه «مخزون منخفض» لما ينزل المتوفّر لهذا العدد أو أقل.", ofVariant:"اختاري", ofVarNeed:"اختاري النوع لـ", ofVarShort:"الكمية غير كافية لـ", ofLeft:"متوفّر", navMenu:"القائمة الرئيسية", navHome:"الرئيسية", navMore:"المزيد", hMorning:"صباح الخير", hEvening:"مساء الخير", hSalesToday:"مبيعات اليوم (المستلمة)", hDelivered:"طلب مستلم", hNewToday:"طلبات جديدة اليوم", hMonth:"مبيعات هذا الشهر", hSeeDash:"لوحة المتابعة ←", hToDo:"للمتابعة", hSeeAll:"كل الطلبات", hAllDone:"كل شي تمام 👏 لا توجد طلبات بالانتظار.", hNoOrders:"لا توجد طلبات بعد. شاركي رابط متجرك من الأسفل!", hStock:"تنبيهات المخزون", hStockGo:"عرض المخزون", hSetup:"ابدئي مع دفتر", hGo:"ابدئي", gsProduct:"أضيفي أول منتج", gsLogo:"ضعي شعار المتجر", gsDelivery:"جهّزي التوصيل (الأجرة أو الطرق)", gsOrder:"استقبلي أول طلب", mDash:"المبيعات، الربح، الأكثر مبيعاً", mCust:"زبون", mDrv:"سائق", mSpace:"المتجر، التوصيل، العروض، الفريق، الاشتراك", mAdmin:"إدارة المشتركات", oBack:"الطلبات", oMore:"إجراءات أخرى", oCustomer:"الزبون", oCall:"اتصال", oItems:"المنتجات", oPayDel:"الدفع والتوصيل", eOrdersT:"لا توجد طلبات بعد", eNoMatchT:"لا توجد نتائج", eNoMatchX:"جرّبي كلمة أو فلتر آخر.", eClear:"مسح الفلاتر", eNewOrder:"طلب جديد", eShareLink:"نسخ رابط المتجر", eProdT:"قائمة منتجاتك فارغة", eCustT:"لا يوجد زبائن بعد", eDrvT:"لا يوجد سائقون", eStockT:"المخزون فارغ", eMovesT:"السجل فارغ", pSearch:"ابحثي عن منتج…", refreshed:"تم التحديث ✓", offline:"لا يوجد اتصال — تأكدي من الإنترنت قبل الحفظ", dMoreCash:"التحصيل والمتابعة", dMoreCost:"التكاليف والربح", dChartEmpty:"لا توجد مبيعات مستلمة في هذه الفترة بعد.", dNew:"جديد", eOrdersX:"أضيفي طلباً وصلك بالهاتف أو واتساب، أو شاركي رابط متجرك لتستقبلي طلبات إلكترونية.", pubSlogan:"اطلبي بنقرة واحدة", kQ:"ما نوع نشاطك؟", kHome:"بائعة من البيت / متجر فردي", kHomeX:"تبيعين من البيت عبر إنستغرام أو فيسبوك أو واتساب: ابدئي الآن مع دفتر.", kBiz:"شركة، محل أو مطعم", kBizX:"نشاط له محل أو فريق عمل أو عدة فروع: سجّل في «دفتر متجري»، قريباً.", kChange:"تغيير", kBack:"رجوع", wlTitle:"«دفتر متجري» قريباً 🚀", wlIntro:"النسخة الخاصة بالشركات: قائمة أو كتالوج، زبائن دائمون، عدة فروع وتطبيق لزبائنك. اترك بياناتك وسنتواصل معك عند الإطلاق.", wlBiz:"اسم الشركة / المحل", wlAct:"النشاط", wlCity:"المدينة", wlOwner:"اسمك", wlPhone:"الهاتف / واتساب", wlBranches:"عدد الفروع", wlBranchesS:"فروع", wlNote:"ماذا تحتاج؟", wlNotePh:"مثلاً: طلبات سفري، توصيل، بطاقة ولاء…", wlSend:"انضم لقائمة الانتظار", wlThanks:"شكراً، تم التسجيل!", wlThanksX:"أنت الآن في قائمة انتظار «دفتر متجري». سنتواصل معك عبر واتساب عند الإطلاق. وفي الأثناء، يمكنك تجربة دفتر مجاناً.", wlTry:"جرّب دفتر في الأثناء", wlErrBiz:"اكتب اسم الشركة أو المحل.", wlErrPhone:"رقم الهاتف غير صحيح.", wlErrEmail:"البريد الإلكتروني غير صحيح.", act_shop:"محل / متجر", act_restaurant:"مطعم", act_cafe:"مقهى / حلويات", act_supermarket:"سوبرماركت / بقالة", act_beauty:"تجميل / صالون", act_pharmacy:"صيدلية", act_other:"أخرى", aWait:"قائمة الانتظار", wl_new:"جديد", wl_contacted:"تم التواصل", wl_converted:"أصبح زبوناً", wl_refused:"غير مهتم", wlDelQ:"حذف هذا التسجيل؟", wlEmpty:"لا توجد شركات مسجّلة بعد.", wlNoTable:"قائمة الانتظار غير مفعّلة بعد: شغّلي تحديث SQL رقم v23 في Supabase.", wlAdminHint:"شركات مهتمة بـ«دفتر متجري». تواصلي معهم عبر واتساب عند الإطلاق.", pubDeliv:"التوصيل", pubFrom2:"ابتداءً من", pubCodOk:"الدفع عند الاستلام", pubCliqOk:"نقبل كليك والمحافظ", pubProductsN:"منتج", pubShare:"مشاركة", pubNew:"جديد", pubPromoB:"عروض", pubCatalog:"منتجاتنا", pubShareProd:"شاركي هذا المنتج عبر واتساب", pubInCart:"في السلة", pubAdd:"أضيفي للسلة", pubSeeCart:"عرض السلة ←", pubAdded:"تمت الإضافة للسلة ✓", copied:"تم نسخ الرابط ✓", vitSec:"واجهة متجري (موقع مصغّر)", vitHint:"هذه الصفحة التي تراها زبوناتك عند فتح رابطك: ضعي صورة غلاف جميلة، نبذة عنك ولونك المفضل.", vitCoverPick:"إضافة صورة غلاف", vitCoverChange:"تغيير الغلاف", vitCoverHint:"نصيحة: صورة عريضة لمنتجاتك (بالعرض).", vitAbout:"نبذة عن المتجر", vitAboutPh:"مثلاً: كيك بيتي بحب من عمّان 🍰 الطلب قبل 24 ساعة.", vitColor:"لون الواجهة", vitSee:"عرض واجهتي", vitSaved:"تم حفظ الواجهة ✓", prMore:"صور إضافية", prMoreHint:"حتى 5 صور إضافية: تظهر كمعرض صور في الواجهة.", prCompare:"السعر القديم (مشطوب)", prCompareHint:"للعروض: اكتبي السعر القديم الأعلى. الواجهة تعرضه مشطوباً مع شارة −%.", lpKicker:"مصمَّم للبائعات من البيت في الأردن", lpH1a:"بيعي أكثر.", lpH1b:"بتعب أقل.", lpSub:"واجهة متجرك الإلكترونية، طلباتك، مخزونك وتوصيلك — في تطبيق واحد سهل، بالعربي والإنجليزي والفرنسي.", lpTrial:"{d} يوماً مجاناً، ثم", lpPerMonth:"شهرياً.", lpEmail:"بريدك الإلكتروني", lpStart:"ابدئي مجاناً", lpNoCard:"بدون بطاقة بنكية. جاهز خلال 5 دقائق.", lpF1:"طلب جديد!", lpF2:"مبيعات الشهر", lpF3:"قيد التوصيل", lpWhoT:"لكل من تبيع من البيت", lpW1:"🍰 كيك وحلويات", lpW2:"👗 ملابس وعبايات", lpW3:"💄 تجميل وعطور", lpW4:"💍 إكسسوارات ومجوهرات", lpW5:"🧶 أشغال يدوية وديكور", lpW6:"🐦 حيوانات وأكثر", lpHowT:"كيف يعمل دفتر؟", lpS1:"أنشئي واجهتك", lpSx1:"أضيفي منتجاتك بالصور والأسعار والخيارات. اختاري لونك.", lpS2:"شاركي رابطك", lpSx2:"في بايو إنستغرام وعلى فيسبوك وواتساب.", lpS3:"استقبلي الطلبات", lpSx3:"الزبونات يطلبن بأنفسهن. وأنتِ تتابعين كل شيء: التوصيل، الدفع، المخزون.", lpBlockT:"رابط واحد. بدون رسائل.", lpBlockX:"خلص «كم السعر؟» و«متوفر؟» على الخاص: زبوناتك يشفن كل شيء ويطلبن مباشرة.", lpFeatT:"كل ما تحتاجينه", lpFt1:"واجهة جميلة", lpFx1:"موقع مصغّر بالصور والأقسام والعروض والسلة.", lpFt2:"الطلبات وواتساب", lpFx2:"إشعارات، رسائل جاهزة، ورابط تتبّع للزبونة.", lpFt3:"المخزون", lpFx3:"ألوان، مقاسات، نكهات: المخزون يتحدّث لوحده.", lpFt4:"السائقون", lpFx4:"رابط للسائق ومتابعة المبالغ المحصّلة.", lpFt5:"كليك وعند الاستلام", lpFx5:"الدفع بكليك مع إثبات، أو نقداً.", lpFt6:"لوحة المتابعة", lpFx6:"المبيعات، الربح، الأكثر مبيعاً.", lpPlan:"اشتراك واحد بسيط", lpMonth:"شهر", lpI1:"واجهة متجر بلا حدود", lpI2:"طلبات وزبونات بلا حدود", lpI3:"إدارة المخزون والسائقين", lpI4:"أكواد خصم وإيصالات PDF", lpI5:"دعم بالعربي عبر واتساب", lpFaqT:"أسئلة شائعة", lpQ1:"هل أحتاج أن أعرف إنشاء موقع؟", lpA1:"لا. تضيفين منتجاتك من هاتفك، ودفتر ينشئ الواجهة لك.", lpQ2:"كيف أدفع الاشتراك؟", lpA2:"عبر كليك أو تحويل بنكي في الأردن، بعد الفترة المجانية.", lpQ3:"هل تحتاج زبوناتي لتنزيل تطبيق؟", lpA3:"لا. يفتحن رابطك فقط ويطلبن.", lpQ4:"هل يمكنني التوقف متى أردت؟", lpA4:"نعم، بدون أي التزام.", lpBizT:"عندك شركة أو محل أو مطعم؟", lpBizX:"«دفتر متجري» قريباً: سجّل في قائمة الانتظار.", lpBizBtn:"قائمة الانتظار", lpDiscover:"اكتشفي دفتر", pubShopNow:"تسوّقي الآن", vitStyle:"شكل الواجهة", vitClassic:"كلاسيكي", vitClassicX:"ناعم وأنيق", vitBold:"مجلة", vitBoldX:"عناوين كبيرة ولافتة", noteCustPh:"مثلاً: عيد ميلاد سعيد سارة", noteNeed:"الرجاء تعبئة:", noteLbl:"نص خاص تكتبه الزبونة", notePh:"مثلاً: الاسم المكتوب على الكيك", noteReq:"إجباري", noteHint:"الزبونة تكتب النص عند الطلب (120 حرفاً كحد أقصى). يظهر في الطلب مع ✍️.", dueNeed:"اختاري تاريخ التوصيل.", dueSoon:"الطلب قبل {d} يوم على الأقل: اختاري تاريخاً لاحقاً.", dayFull:"هذا اليوم ممتلئ 😔 اختاري تاريخاً آخر.", slotNeed:"اختاري وقت التوصيل.", leadHint:"الطلب قبل {d} يوم على الأقل.", slotLbl:"وقت التوصيل", vacClosed:"المتجر في إجازة: الطلبات ترجع قريباً.", vacTitle:"المتجر في إجازة", vacDefault:"نأخذ استراحة لبضعة أيام.", vacBack:"ترجع الطلبات يوم", dispoSec:"المواعيد والأوقات", dispoHint:"حتى لا يضغط عليكِ الشغل: مدة التحضير، عدد الطلبات في اليوم وأوقات التوصيل.", leadLbl:"مدة التحضير (بالأيام)", leadLblX:"0 = نفس اليوم. مثلاً 1 للكيك الذي يُطلب قبل يوم.", capLbl:"أقصى عدد طلبات في اليوم", capPh:"بلا حد", capLblX:"بعدها يظهر اليوم «ممتلئ» للزبونات.", slotsLbl:"أوقات التوصيل", slotsHint:"افصلي بينها بفاصلة. اتركيها فارغة إذا ما في أوقات محددة.", dispoSaved:"تم حفظ المواعيد ✓", vacSec:"وضع الإجازة", vacHint:"الواجهة تبقى ظاهرة لكن لا أحد يستطيع الطلب حتى التاريخ المختار (ضمناً).", vacUntil:"حتى", vacMsg:"رسالة للزبونات", vacStart:"تفعيل وضع الإجازة", vacStop:"إنهاء الإجازة", vacOn:"وضع الإجازة مفعّل", vacNeedDate:"اختاري تاريخ النهاية.", vacSaved:"تم تفعيل وضع الإجازة 🌴", vacEnded:"أهلاً بعودتك! الطلبات مفتوحة من جديد.", vacSellerNote:"الزبونات يرين واجهتك لكن لا يستطعن الطلب.", rvTitle:"آراء الزبونات", rvThanks:"شكراً على رأيك! 💛", rvAsk:"كيف كانت تجربتك مع الطلب؟", rvPh:"كلمة صغيرة (اختياري)…", rvSend:"أرسلي رأيي", rvTab:"آراء الزبونات", mRev:"تقييمات وتعليقات زبوناتك", rvN:"رأي ظاهر", rvHint:"الزبونات يقيّمن الطلب من رابط التتبّع بعد الاستلام. يمكنك إخفاء أي رأي.", rvHide:"إخفاء", rvShow:"إظهار", rvShown:"ظاهر في الواجهة", rvHidden:"مخفي من الواجهة", rvEmptyT:"لا توجد آراء بعد", rvEmptyX:"بعد التوصيل، اطلبي رأي الزبونة من صفحة الطلب (زر ⭐).", rvNoTable:"الآراء غير مفعّلة بعد: شغّلي تحديث SQL رقم v27 في Supabase.", rvAskBtn:"اطلبي رأيها عبر واتساب", rvAskMsg:"مرحباً {name} 😊 شكراً لطلبك من {shop}! رأيك يهمنا كثيراً: قيّمينا خلال 10 ثوانٍ من هنا ⭐", bcTitle:"رسالة جماعية", bcHint:"اكتبي رسالة، ثم أرسليها لكل زبونة على واتساب (ضغطة لكل واحدة). لا ترسلي كثيراً حتى لا يتم حظرك.", bcAud:"لمن؟", bcAll:"كل زبوناتي", bcRecent:"زبونات الشهر الأخير", bcLoyal:"الزبونات الدائمات (3 طلبات وأكثر)", bcSleep:"زبونات بدون طلب منذ شهرين", bcCity:"زبونات مدينة معيّنة", bcTpl:"نماذج جاهزة", bcT1:"🆕 منتج جديد", bcT2:"🏷️ عرض", bcT3:"🌴 رجعنا من الإجازة", bcM1:"مرحباً {name} 🌸 عندنا جديد! اكتشفيه في متجرنا:", bcM2:"مرحباً {name} 🎁 عرض خاص لهذا الأسبوع فقط! لا يفوتك:", bcM3:"مرحباً {name} 😊 رجعنا! الطلبات مفتوحة من جديد:", bcMsg:"الرسالة", bcPh:"اكتبي رسالتك…", bcName:"{name} يُستبدل باسم الزبونة.", bcLink:"إضافة رابط متجري", bcPeople:"زبونة", bcSent:"تم إرسالها", bcCopy:"نسخ الأرقام", bcCopied:"تم نسخ الأرقام ✓", bcSend:"إرسال", bcDone:"أُرسلت", bcNone:"لا توجد زبونة برقم واتساب في هذه المجموعة.", bcClose:"إغلاق", pxSec:"بكسل فيسبوك / إنستغرام", pxHint:"لإعلاناتك الممولة: فيسبوك يقيس الزيارات والإضافة للسلة والطلبات من واجهتك.", pxLbl:"رقم البكسل (Pixel ID)", pxWhere:"مكانه: Meta Business Suite ▸ مدير الأحداث ▸ مصادر البيانات ▸ البكسل الخاص بك (رقم من 15–16 خانة).", pxErr:"رقم البكسل يجب أن يكون من 10 إلى 20 رقماً.", pxSaved:"تم حفظ البكسل ✓", dVisits:"زيارات الواجهة", dVisitsX:"مرة فُتح الرابط", dVisitsS:"زيارة", dConv:"نسبة التحويل", lgTerms:"شروط الاستخدام", lgPrivacy:"الخصوصية", lgUpdated:"آخر تحديث", rpTitle:"الاستبدال والاسترجاع", rpHint:"تظهر أسفل واجهتك: تطمئن الزبونات قبل الطلب.", rpPh:"مثلاً: الاستبدال خلال 3 أيام إذا لم تُلبس القطعة. الكيك لا يُرجع ولا يُستبدل.", rpSaved:"تم حفظ السياسة ✓", hpTab:"المساعدة", mHelp:"أسئلة شائعة وتواصل", hpTitle:"كيف نقدر نساعدك؟", hpSub:"إجابات الأسئلة الأكثر شيوعاً. وإلا راسلينا.", hpSearch:"ابحثي عن سؤال…", hpContact:"تحتاجين مساعدة؟", hpContactX:"نرد بالعربي أو الفرنسي أو الإنجليزي.", hp1q:"كيف أشارك متجري؟", hp1a:"الرئيسية ▸ «رابط متجري» ▸ نسخ أو مشاركة عبر واتساب. ضعي الرابط في بايو إنستغرام وعلى فيسبوك: الزبونات يطلبن بأنفسهن.", hp2q:"كيف أضيف منتجاً بالصور والخيارات؟", hp2a:"منتجاتي ▸ + منتج جديد. أضيفي الصورة الرئيسية وحتى 5 صور إضافية، السعر، القسم، ثم الخيارات (لون، مقاس، إضافات) أو نصاً خاصاً.", hp3q:"كيف يعمل المخزون؟", hp3a:"المخزون ▸ + إضافة للمخزون. تُحجز الكمية عند طلب الزبونة، وتصبح مباعة عند الإرسال للتوصيل، وترجع إذا رُفض الطلب. استعملي «تعديل الكمية» للشراء أو الإرجاع أو التالف أو الجرد.", hp4q:"كيف أستقبل الدفع بكليك؟", hp4a:"الإعدادات ▸ المتجر: اكتبي اسم كليك المستعار. الزبونة تراه وتدفع ثم ترفع صورة الإيصال، وتظهر في الطلب (📎 إثبات الدفع).", hp5q:"كيف أعمل مع سائق توصيل؟", hp5a:"المزيد ▸ السائقون ▸ + سائق جديد، ثم أرسلي له رابطه. عند إرسال طلب للتوصيل اختاري السائق: هو يؤكد التسليم والمبلغ المحصّل من رابطه.", hp6q:"كيف أنشئ كود خصم؟", hp6a:"الإعدادات ▸ أكواد الخصم ▸ + كود جديد: نسبة، مبلغ ثابت أو توصيل مجاني، مع حد أدنى وتاريخ انتهاء وعدد استعمالات.", hp7q:"كيف أغلق متجري لبضعة أيام؟", hp7a:"الإعدادات ▸ المواعيد ▸ وضع الإجازة: اختاري تاريخ النهاية ورسالة. الواجهة تبقى ظاهرة لكن الطلبات تتوقف.", hp8q:"كيف أدفع اشتراكي؟", hp8a:"الإعدادات ▸ الاشتراك: حوّلي المبلغ بكليك أو تحويل بنكي، ثم صرّحي بالدفعة. يتم تأكيدها بعد التحقق.", exTab:"المصاريف", mExp:"مشتريات، تغليف، إعلانات… ← الربح الصافي", exNew:"مصروف", exEdit:"تعديل المصروف", exCat:"الفئة", exAmount:"المبلغ", exDay:"التاريخ", exLabel:"التفاصيل", exLabelPh:"مثلاً: طحين وسكر، المورد X", exErrAmt:"اكتبي المبلغ.", exSaved:"تم حفظ المصروف ✓", exDelQ:"حذف هذا المصروف؟", exTotal:"المصاريف", exN:"مصروف", exNet:"الربح الصافي", exNetX:"الربح الإجمالي − المصاريف", exGrossX:"المبيعات المستلمة − سعر الشراء", exByCat:"حسب الفئة", exSee:"عرض", exEmptyT:"لا مصاريف هذا الشهر", exEmptyX:"سجّلي مشترياتك من مواد وتغليف وإعلانات… لتعرفي ربحك الحقيقي.", exNoTable:"المصاريف غير مفعّلة بعد: شغّلي تحديث SQL رقم v28 في Supabase.", ex_stock:"مواد / بضاعة", ex_packaging:"تغليف", ex_ads:"إعلانات", ex_delivery:"توصيل", ex_subscription:"اشتراكات", ex_tools:"معدات", ex_other:"أخرى", card:"بطاقة بنكية", cardPaid:"مدفوع بالبطاقة", cardWait:"بانتظار الدفع بالبطاقة", cardRedirect:"تم تسجيل طلبك. ادفعي الآن بالبطاقة بأمان (فيزا، ماستركارد).", cardPayNow:"ادفعي بالبطاقة", cardOpening:"جارٍ فتح صفحة الدفع الآمنة…", cardErr:"تعذّر فتح الدفع بالبطاقة. حاولي مرة أخرى أو تواصلي مع المتجر.", cardSec:"الدفع بالبطاقة (PayTabs)", cardHint:"زبوناتك يدفعن بفيزا / ماستركارد على صفحة PayTabs الآمنة، والمبلغ يصل لحسابك في PayTabs. يلزم حساب تاجر PayTabs الأردن.", cardOn:"عرض الدفع بالبطاقة في واجهتي", cardProfile:"Profile ID من PayTabs", cardKey:"Server Key من PayTabs", cardKeySaved:"محفوظ", cardKeyHint:"المفتاح محفوظ بأمان على الخادم: لن يظهر مرة أخرى حتى لك. اتركيه فارغاً للإبقاء عليه.", cardIncomplete:"ينقص Profile ID أو Server Key: البطاقة لن تظهر في الواجهة بعد.", cardProfErr:"Profile ID أرقام فقط.", cardSaved:"تم حفظ الدفع بالبطاقة ✓", shipSec:"شركة التوصيل", shipNone:"— بدون —", shipRef:"رقم تتبّع الشحنة", shipTrack:"تتبّع الشحنة", shipOther:"شركة أخرى", crBtn:"شركة التوصيل", crTitle:"إرسال لشركة التوصيل", crHint:"للطلبات بالانتظار وقيد التوصيل: صدّري القائمة لشركة التوصيل (أرامكس، سمسا…) أو اطبعي الملصقات لتلصقيها على الطرود.", crCount:"عدد الطلبات", crCsv:"تصدير (Excel)", crLabels:"طباعة الملصقات", crApi:"الإرسال التلقائي لشركة التوصيل (API) يتفعّل بمجرد فتح حساب تجاري لديها.", crPcs:"قطعة", crCod:"للتحصيل:", cardKeyErr:"مفتاح الخادم غير صحيح: انسخيه من PayTabs › Developers › Key management (يبدأ بحرف S). ليس كلمة المرور الخاصة بك.",cliqWallet:"كليك / محفظة إلكترونية", cliqWalletHint:"من تطبيق البنك أو المحفظة الإلكترونية: اختاري «تحويل CliQ» والصقي هذا الاسم المستعار.", cliqWalletSeller:"يمكن ربط اسمك المستعار ببنكك أو بمحفظتك (زين كاش، أورنج موني…). تدفع الزبونات من أي بنك أو محفظة.",close:"إغلاق", qrBtn:"رمز QR", qrTitle:"رمز QR لمتجرك", qrHint:"اطبعيه على الأكياس والعلب والبطاقات: تمسحه الزبونة بكاميرا الهاتف وتدخل مباشرة إلى متجرك.", qrScan:"امسحي الرمز للطلب", qrPng:"تنزيل الصورة", qrPrint:"طباعة 12 ملصقاً", rulesSec:"الحد الأدنى والتوصيل المجاني", minLbl:"الحد الأدنى للطلب", minHint:"فارغ = بدون حد أدنى. يُحسب على المنتجات بدون التوصيل.", fzLbl:"توصيل مجاني حسب المدينة / المنطقة", fzHint:"مثال: مجاني في عبدون ابتداءً من 20 د.أ. ضعي 0 ليكون التوصيل مجانياً دائماً في هذه المنطقة.", fzAll:"كل المدينة", fzFrom:"مجاني ابتداءً من", fzAdd:"إضافة منطقة", fzNone:"لا توجد مناطق بعد.", rulesSaved:"تم حفظ القواعد ✓", minNote:"الحد الأدنى للطلب {m} د.أ — أضيفي {r} د.أ.", minErr:"لم يصل الطلب إلى الحد الأدنى.", zoneNote:"التوصيل مجاني لمنطقتك ابتداءً من {m} د.أ.", zoneOk:"التوصيل مجاني لمنطقتك 🎉", pubZones:"توصيل مجاني لبعض المناطق", pubMin:"الحد الأدنى", giftOn:"🎁 هذا الطلب هدية", giftTo:"اسم المُهدى إليه", giftPhone:"هاتف المُهدى إليه", giftMsg:"رسالة على البطاقة", giftMsgPh:"مثال: كل عام وأنتِ بخير ❤️", giftHide:"لا تُظهري السعر للمُهدى إليه", giftCodWarn:"هدية بدون سعر: ادفعي عبر كليك / المحفظة أو بالبطاقة، لا يدفع المُهدى إليه شيئاً.", giftTitle:"طلب هدية", giftFor:"إلى", giftNoPrice:"بدون إظهار السعر", giftPrint:"طباعة بطاقة الهدية", giftSlip:"محتوى الطرد", reorder:"اطلبي مرة أخرى", reorderOk:"تمت إضافة طلبك السابق إلى السلة. راجعيه ثم أرسليه.", reorderSkip:"بعض المنتجات لم تعد متوفرة أو يجب اختيارها من جديد.", tiktok:"رابط تيك توك", ttPxLbl:"معرّف بكسل تيك توك", ttPxWhere:"مكانه: TikTok Ads Manager › Tools › Events › Web › البكسل الخاص بك (مثال C4ABC123DEF456).", ttPxErr:"معرّف بكسل تيك توك غير صحيح (حروف وأرقام فقط).", moreSale:"خيارات بيع إضافية", preLbl:"📅 طلب مسبق: متوفر ابتداءً من", preHint:"يمكن للزبونات الطلب الآن لموعد ابتداءً من هذا اليوم.", untilLbl:"⏳ إصدار محدود: معروض للبيع حتى", untilHint:"يختفي المنتج من المتجر بعد هذا التاريخ.", tiersLbl:"📦 عروض الكمية: سعر القطعة حسب الكمية", tiersHint:"مثال: من 3 قطع ← 9 د.أ للقطعة. ينخفض السعر تلقائياً في السلة.", tierFrom:"من", tierPcs:"قطع ←", tierEach:"د.أ / قطعة", tierAdd:"إضافة عرض", videoLbl:"🎬 فيديو (رابط يوتيوب أو تيك توك أو إنستغرام أو فيسبوك)", videoErr:"رابط الفيديو غير صحيح: يجب أن يبدأ بـ https://", bPre:"طلب مسبق", bUntil:"حتى", bPack:"عرض كمية", preFrom:"متوفر ابتداءً من", untilTxt:"معروض للبيع حتى", packEach:"للقطعة", watchVideo:"شاهدي الفيديو", preNeed:"طلب مسبق: اختاري موعداً ابتداءً من {d}.", packLine:"سعر العرض", loySec:"بطاقة الولاء", loyHint:"كافئي زبوناتك الدائمات: بعد عدد من الطلبات المُسلَّمة يحصل الطلب التالي على المكافأة تلقائياً (لا تُجمع مع كود الخصم).", loyOn:"تفعيل بطاقة الولاء", loyN:"عدد الطلبات المُسلَّمة", loyKind:"المكافأة", loyPct:"% خصم", loyAmt:"مبلغ مخصوم (د.أ)", loyFree:"توصيل مجاني", loyVal:"القيمة", loySaved:"تم حفظ بطاقة الولاء ✓", loyErr:"تحققي من العدد (من 2 إلى 50) ومن القيمة.", loyChip:"الولاء: {r} بعد {n} طلبات", loyReward:"مكافأة الولاء", loyReady:"🎉 ستُطبَّق مكافأة الولاء على هذا الطلب.", loyLeft:"💝 باقي {k} طلب(ات) مُسلَّمة للحصول على: {r}.", loyGot:"🎉 تم تطبيق مكافأة الولاء!", loyCard:"بطاقة الولاء", rPct:"خصم {v}%", rAmt:"خصم {v} د.أ", rFree:"توصيل مجاني", catBtn:"كتالوج إنستغرام", catDone:"تم تصدير {n} منتج(ات) — المنتجات بدون صورة لا تُضاف. استوردي الملف في Meta Commerce Manager › Catalog › Data sources.", cfSec:"الطلبات الوهمية", cfHint:"طلبات الزبونات الجديدات عبر المتجر مع الدفع عند الاستلام تُعلَّم «بانتظار التأكيد». أرسلي لها رسالة واتساب قبل التحضير.", cfOn:"تعليم طلبات الزبونات الجديدات «بانتظار التأكيد»", cfTag:"بانتظار التأكيد", cfBanner:"زبونة جديدة والدفع عند الاستلام: أكّدي الطلب قبل تحضيره.", cfAsk:"طلب التأكيد", cfDone:"تم تأكيد الطلب", cfOk:"مؤكَّد", cfSaved:"تم حفظ الإعداد ✓", cfMsg:"مرحباً {n}، وصلنا طلبك رقم #{no} من {s} بقيمة {t} د.أ. الرجاء الرد بـ «نعم» لتأكيد الطلب 🙏", phoneJo:"رقم غير صحيح: رقم الموبايل الأردني يبدأ بـ 077 أو 078 أو 079 (10 أرقام). للرقم الأجنبي ابدئي بـ +.", pubConfirmTip:"ليتم تحضير طلبك بشكل أسرع، أكّديه عبر واتساب 👇", dmSec:"اسم نطاق خاص (دومين)", dmHint:"مثال: rana-sweets.com: تكتب الزبونات عنوانك الخاص ويدخلن مباشرة إلى متجرك.", dmLbl:"النطاق الخاص بك (بدون https://)", dmErr:"نطاق غير صحيح (مثال: rana-sweets.com).", dmTaken:"هذا النطاق مستعمل من متجر آخر.", dmSaved:"تم حفظ النطاق ✓", dmSteps:"1. اشتري النطاق (Namecheap أو GoDaddy…). 2. احفظيه هنا. 3. أرسليه لدعم دفتر: نقوم بتفعيله ونرسل لك إعدادَي DNS لنسخهما عند مزوّد النطاق.", dmSend:"إرسال للدعم", dmMail:"نطاق جديد للتفعيل", rpBtn:"التقرير الشهري", rpTitle:"التقرير الشهري", rpMonth:"الشهر", rpPrint:"طباعة / PDF", rpWa:"إرسال عبر واتساب", rpMail:"إرسال بالبريد", rpReady:"📄 تقرير شهر {m} جاهز", rpOpen:"عرض التقرير", rpSales:"المبيعات (المُسلَّمة)", rpOrders:"الطلبات المستلمة", rpDelivered:"المُسلَّمة", rpRefused:"المرفوضة", rpAvg:"متوسط السلة", rpGross:"الربح الإجمالي", rpExp:"المصاريف", rpNet:"صافي الربح", rpNewC:"زبونات جديدات", rpVisits:"زيارات المتجر", rpConv:"نسبة التحويل", rpTopP:"أكثر المنتجات مبيعاً", rpTopC:"أفضل الزبونات", rpExpCat:"المصاريف حسب الفئة", rpVs:"مقارنة بالشهر السابق", rpNone:"لا توجد بيانات لهذا الشهر.", rpGen:"أُنشئ بواسطة دفتر في", aiBtn:"اكتبي بالذكاء الاصطناعي", aiBusy:"جارٍ الكتابة…", aiLimit:"تم بلوغ الحد اليومي (30 وصفاً). حاولي غداً.", aiFallback:"اقتراح تلقائي (الذكاء الاصطناعي غير مفعّل بعد).", aiDone:"تم اقتراح وصف ✓ — راجعيه وعدّليه إذا لزم.", dash:"لوحة المتابعة", dToday:"اليوم", d7:"7 أيام", d30:"30 يوم", dMonth:"هذا الشهر", dPrevMonth:"الشهر الماضي", dYear:"هذه السنة", dSales:"المبيعات المسلّمة", dOrders:"الطلبات المستلمة", dAvg:"متوسط الطلب", dRefuse:"نسبة الرفض", dVsPrev:"مقارنة بالفترة السابقة", dCollected:"تم تحصيله", dToCollect:"للتحصيل", dInProgress:"قيد التنفيذ (انتظار + توصيل)", dChart:"المبيعات المسلّمة يومياً", dChartM:"المبيعات المسلّمة شهرياً", dTopProducts:"المنتجات الأكثر مبيعاً", dTopCustomers:"أفضل الزبائن", dTopAreas:"المدن", dQty:"الكمية", dAmount:"المبلغ", dOrdersN:"طلبات", dNone:"لا توجد مبيعات مسلّمة في هذه الفترة بعد.", dOnline:"طلبات إلكترونية", dDeliveryFees:"منها توصيل", dTable:"عرض الجدول", orders:"الطلبات", customers:"الزبائن", space:"الإعدادات", adminTab:"الإدارة", all:"الكل",
    search:"ابحث بالاسم أو الهاتف أو المنطقة…",
    newOrder:"طلب جديد", newCustomer:"زبون جديد", editCustomer:"تعديل الزبون",
    toShipping:"أرسل للتوصيل", toDelivered:"تم الاستلام", back:"تراجع",
    wa:"أبلغ عبر واتساب", del:"حذف", confirmDel:"حذف هذا الطلب؟", yes:"نعم، احذف", no:"إلغاء",
    customer:"الزبون", existing:"اختر زبوناً", addNew:"+ زبون جديد", name:"الاسم", phone:"الهاتف", area:"المنطقة", city:"المدينة", chooseCity:"اختاري المدينة", chooseArea:"اختاري المنطقة", otherArea:"منطقة أخرى…", otherCity:"مدينة أخرى…", typeArea:"اكتبي اسم المنطقة", typePlace:"اكتبي المدينة والمنطقة", errCity:"اختاري المدينة والمنطقة للتوصيل.",
    products:"المنتجات", product:"المنتج", qty:"الكمية", price:"السعر", addLine:"+ أضف منتجاً",
    delivery:"أجرة التوصيل", payment:"الدفع", cod:"عند الاستلام", cliq:"كليك CliQ", due:"موعد التوصيل", note:"ملاحظة",
    total:"المجموع", save:"حفظ", cancel:"إلغاء",
    errCust:"اختر زبوناً أو أدخل اسمه ورقم هاتفه.", errItems:"أضف منتجاً واحداً على الأقل مع السعر.",
    ordersN:"طلبات", spent:"مجموع المشتريات", last:"آخر طلب", noOrders:"لا توجد طلبات بعد. اضغطي «طلب جديد».",
    noMatch:"لا توجد طلبات في هذا العرض.", noCustomers:"لا يوجد زبائن بعد. يُضافون تلقائياً عند إنشاء طلب.",
    viewOrders:"عرض طلباته", edit:"تعديل",
    saved:"تم حفظ الطلب", updated:"تم تحديث الحالة", deleted:"تم الحذف", custSaved:"تم حفظ الزبون",
    err:"تعذّر الحفظ. تحقّق من الاتصال وحاول مجدداً.",
    today:"اليوم", tomorrow:"غداً", cur:"د.أ", filtered:"تصفية حسب", clear:"عرض الكل",
    settings:"إعدادات المتجر", shopName:"اسم المتجر", facebook:"رابط فيسبوك", instagram:"رابط إنستغرام",
    waNum:"رقم واتساب المتجر", cliqAlias:"اسمي المستعار على كليك (ليدفع لي الزبائن)",
    linksHint:"الصق الرابط كاملاً أو اسم الحساب فقط (@...).", profileSaved:"تم حفظ الإعدادات",
    commSec:"عمولة دفتر", commIntro:"يأخذ دفتر عمولة على الطلبات المستلمة خلال الشهر.", rate:"النسبة",
    month:"الشهر", salesDelivered:"المبيعات المستلمة", ordersCount:"طلبات", commDue:"العمولة المستحقة", paidAmt:"المدفوع",
    remaining:"المتبقي", payHow:"ادفع عبر كليك إلى الاسم المستعار", payIban:"أو بتحويل بنكي", copy:"نسخ", copied:"تم النسخ",
    payRef:"رقم مرجع التحويل (اختياري)", iPaid:"دفعت", paidOk:"تم تسجيل الدفعة، سيتم التحقق منها.",
    nothingDue:"لا يوجد مبلغ مستحق لهذا الشهر.", history:"دفعاتي", noPayments:"لا توجد دفعات.",
    notConfigured:"لم يتم إعداد حساب الدفع الخاص بدفتر بعد.",
    stPending:"قيد التحقق", stConfirmed:"مؤكَّدة", stRejected:"مرفوضة",
    setupTitle:"جهّزي متجرك", setupIntro:"3 خطوات سريعة. يمكنك تعديل كل شيء لاحقاً من «الإعدادات».",
    step:"الخطوة", of:"من", stLang:"اختاري اللغة", stShop:"متجرك", stLinks:"مواقع التواصل والدفع",
    next:"التالي", prev:"رجوع", start:"ابدئي", errShop:"أدخلي اسم المتجر على الأقل.", welcome:"أهلاً بك", optional:"اختياري",
    login:"تسجيل الدخول", signup:"إنشاء حساب", email:"البريد الإلكتروني", password:"كلمة المرور", passwordHint:"6 أحرف على الأقل",
    forgot:"نسيت كلمة المرور؟", sendReset:"أرسل الرابط", resetSent:"تم إرسال رابط إعادة التعيين إلى بريدك.",
    checkEmail:"تم إنشاء الحساب. افتحي رسالة التأكيد في بريدك ثم عودي لتسجيل الدخول.",
    newPassword:"كلمة مرور جديدة", setPassword:"تغيير كلمة المرور", passwordChanged:"تم تغيير كلمة المرور.",
    authFail:"البريد أو كلمة المرور غير صحيحة.",notConfirmed:"لم يتم تأكيد البريد بعد. افتحي الرابط الذي وصلك ثم سجّلي الدخول مجدداً.", authTagline:"طلباتك وزبائنك في مكان واحد.",
    logout:"تسجيل الخروج", account:"الحساب",
    configMissing:"التطبيق غير مربوط بـ Supabase بعد. افتحي ملف config.js والصقي عنوان المشروع ومفتاحه (الدليل، الخطوة 3).",
    adminTitle:"إدارة دفتر", recvSec:"حساب استلام العمولات", bank:"البنك", chooseBank:"اختاري البنك",
    holder:"اسم صاحب الحساب", iban:"رقم الآيبان IBAN", ibanHint:"الصيغة الأردنية: JO + 28 خانة (30 خانة).",
    ibanErr:"رقم الآيبان غير صحيح. تحقّقي من الخانات الثلاثين.", adminCliq:"الاسم المستعار لاستلام كليك", rateLbl:"نسبة العمولة (%)",
    rateErr:"يجب أن تكون النسبة بين 0 و50%.", sellersSec:"البائعات والعمولات", shop:"المتجر", declared:"المُعلن",
    confirmedAmt:"المؤكَّد", paysSec:"دفعات هذا الشهر", confirm:"تأكيد", reject:"رفض",
    checkBank:"تحقّقي من وصول المبلغ إلى حسابك قبل التأكيد.", unnamed:"متجر بلا اسم", noSellers:"لا توجد بائعات مسجّلات بعد.",
    products:"منتجاتي", newProduct:"منتج جديد", editProduct:"تعديل المنتج", description:"الوصف", photo:"الصورة",
    choosePhoto:"اختاري صورة", changePhoto:"تغيير الصورة", available:"متوفر", hidden:"مخفي", hide:"إخفاء", show:"إظهار",
    noProducts:"لا توجد منتجات بعد. أضيفي منتجاتك بالصورة والسعر، ليتمكن زبائنك من الطلب بأنفسهم.",
    productSaved:"تم حفظ المنتج", confirmDelProduct:"حذف هذا المنتج؟", errProduct:"أدخلي اسم المنتج وسعره.",
    uploading:"جارٍ رفع الصورة…", photoErr:"تعذّر رفع الصورة. جرّبي صورة أخرى.",
    shopLink:"رابط الطلب الخاص بمتجري", shopLinkHint:"ضعي هذا الرابط في بايو إنستغرام وعلى فيسبوك وأرسليه عبر واتساب، ليطلب الزبائن بأنفسهم.",
    open:"فتح", shareWa:"مشاركة عبر واتساب", slugLbl:"عنوان متجري", slugHint:"أحرف إنجليزية صغيرة وأرقام وشَرطات (3 إلى 40).",
    slugErr:"عنوان غير صالح: أحرف إنجليزية صغيرة وأرقام وشَرطات فقط (3 إلى 40).", slugTaken:"هذا العنوان مستخدم. اختاري عنواناً آخر.",
    defaultFee:"أجرة التوصيل المعتادة (د.أ)", fromCatalog:"+ أضيفي من منتجاتي", online:"طلب إلكتروني", newOnline:"طلب إلكتروني جديد!",
    pubOrder:"اطلب", pubYourOrder:"طلبك", pubItems:"قطعة", pubSubtotal:"المجموع الفرعي", pubFee:"التوصيل", pubYourInfo:"معلوماتك",
    pubSend:"أرسل الطلب", pubSending:"جارٍ الإرسال…", pubPickOne:"اختر منتجاً واحداً على الأقل.", pubNameErr:"اكتب اسمك.", pubPhoneErr:"اكتب رقم هاتف صحيحاً.",
    pubThanks:"شكراً لك! تم إرسال طلبك.", pubOrderNo:"رقم الطلب", pubWillContact:"سيتواصل معك المتجر لتأكيد الطلب.",
    pubWaSeller:"أرسل طلبي عبر واتساب", pubAgain:"طلب جديد", pubNotFound:"لم يتم العثور على هذا المتجر. تحقّق من الرابط.",
    pubTooMany:"طلبات كثيرة خلال وقت قصير. حاول بعد بضع دقائق.", pubEmpty:"لا توجد منتجات في هذا المتجر بعد.",
    pubPayCliq:"الدفع عبر كليك إلى الاسم المستعار", pubPowered:"الطلبات تُدار عبر دفتر", pubDateErr:"موعد التوصيل غير صالح.",
    refused:"مرفوض", drivers:"السائقون", newDriver:"سائق جديد", editDriver:"تعديل السائق", driver:"السائق", noDriver:"بدون سائق",
    chooseDriver:"اختاري السائق", confirmShip:"تأكيد الإرسال", sendDriver:"أرسلي للسائق", address:"العنوان التفصيلي", addressPh:"الشارع، البناية، الطابق…",
    toPending:"إرجاع إلى الانتظار", reason:"السبب", collected:"استلمه السائق", noDrivers:"لا يوجد سائقون. أضيفي سائقيك: كل سائق يحصل على رابط يرى فيه طلباته ويؤكد «تم الاستلام» أو «مرفوض».",
    driverLink:"رابط السائق", sendLink:"أرسلي الرابط عبر واتساب", newLink:"رابط جديد", newLinkOk:"تم إنشاء رابط جديد. الرابط القديم لم يعد يعمل.",
    inDelivery:"قيد التوصيل", cashToSettle:"مبلغ عند السائق", settle:"استلمت المبلغ", settled:"تم تسجيل استلام المبلغ", driverSaved:"تم حفظ السائق",
    confirmDelDriver:"حذف هذا السائق؟", errDriver:"أدخلي اسم السائق.",
    drvTitle:"توصيلاتي", drvFor:"السائق", drvNone:"لا توجد طلبات للتوصيل حالياً.", drvToCollect:"المبلغ المطلوب", drvPaidCliq:"مدفوع عبر كليك", drvCall:"اتصال",
    drvDelivered:"تم الاستلام ✓", drvRefused:"مرفوض ✗", drvCash:"المبلغ المستلم (د.أ)", drvReason:"سبب الرفض", drvConfirm:"تأكيد",
    drvReasons:"الزبون غير موجود|الزبون رفض الطلب|العنوان غير واضح|الهاتف لا يرد", drvDone:"تمت اليوم", drvTotal:"مجموع ما استلمته اليوم",
    drvRefresh:"تحديث", drvBadLink:"هذا الرابط لم يعد صالحاً. اطلب رابطاً جديداً من المتجر.", drvSaved:"تم الحفظ", drvOpenMap:"الخريطة",
    payPaid:"مدفوع مسبقاً ✓", payCod:"الدفع عند الاستلام", payCliqWait:"كليك: بانتظار الدفع", markPaid:"تم الدفع", markUnpaid:"إلغاء الدفع",
    alreadyPaid:"مدفوع مسبقاً (كليك أو غيره)", prodFee:"أجرة توصيل هذا المنتج (د.أ)", prodFeeHint:"اتركيها فارغة لاستعمال أجرة التوصيل المعتادة للمتجر.", deliveryShort:"التوصيل",freeDelivery:"مجاني",
    subSec:"اشتراكي",adminFree:"حساب المديرة: لا يوجد اشتراك للدفع ✓", perMonth:"/ شهرياً", subTrial:"فترة تجريبية مجانية حتى", subActive:"الاشتراك فعّال حتى", subGrace:"انتهى الاشتراك في", subLate:"الاشتراك منتهٍ منذ",
    subPendingApproval:"بانتظار موافقة دفتر", subSuspended:"المتجر موقوف", duration:"المدة", monthsN:"شهر", payRefLbl:"المرجع الذي تكتبينه في ملاحظة التحويل",
    bannerPending:"متجرك بانتظار موافقة دفتر. سيعمل رابط الزبائن فور الموافقة.",
    bannerSoon:"ينتهي اشتراكك في", bannerSoon2:"ادفعي الآن حتى لا يتوقف رابط متجرك.",
    bannerGrace:"انتهى اشتراكك. سيتوقف رابط متجرك خلال أيام قليلة: ادفعي للإبقاء عليه فعّالاً.",
    bannerLate:"انتهى الاشتراك: رابط متجرك متوقف. ادفعي لإعادة تفعيله.", bannerSuspended:"متجرك موقوف. تواصلي مع دفتر.",
    payNow:"ادفعي اشتراكي", pubClosed:"هذا المتجر غير متاح مؤقتاً.", errWa:"أدخلي رقم واتساب المتجر.",
    waTaken:"رقم الواتساب هذا مستخدم في متجر آخر.", subPaidOk:"تم تسجيل الدفعة. سيتم تمديد اشتراكك بعد التحقق.",
    sellersSub:"المتاجر", stToApprove:"بانتظار الموافقة", stTrial:"تجريبي", stActive:"فعّال", stLate:"غير مدفوع", stGrace:"متأخر", stSuspended:"موقوف",
    approve:"موافقة", suspend:"إيقاف", reactivate:"إعادة التفعيل", addMonth:"+ شهر مجاني", dupWarn:"⚠️ تكرار محتمل مع", paidUntil:"مدفوع حتى",
    orders30:"طلبات (30 يوماً)", pendingPay:"دفعة للتحقق", subSettings:"الاشتراك", priceLbl:"السعر الشهري (د.أ)", trialLbl:"الفترة التجريبية (أيام)",
    graceLbl:"مهلة السماح (أيام)", sellerUpdated:"تم تحديث المتجر", paysAll:"دفعات الاشتراك", openShop:"عرض المتجر", optSec:"خيارات وإضافات", optPhoto:"صورة الخيار", dOptsSec:"طرق التوصيل", dOptsHint:"الزبونة بتختار بنفسها (مثلاً: عادي – اليوم التالي 3 د.أ، فوري – نفس اليوم 5 د.أ). إذا ما في طرق، بتنطبق أجرة التوصيل العادية.", dOptName:"مثلاً: عادي – اليوم التالي", dOptAdd:"+ إضافة طريقة", dOptsSaved:"تم حفظ طرق التوصيل", deliveryMode:"التوصيل", chooseDelivery:"اختاري طريقة التوصيل", cliqPayTitle:"الدفع عبر كليك", cliqPayTo:"حوّلي المبلغ إلى الاسم المستعار (CliQ):", cliqAmount:"المبلغ المطلوب تحويله", proofLbl:"إثبات الدفع (صورة الإيصال)", proofPick:"أضيفي صورة الإيصال", proofChange:"تغيير", proofErr:"أضيفي صورة إيصال كليك لتأكيد الدفع.", proofView:"📎 إثبات الدفع", proofUploadErr:"تعذّر رفع الصورة. حاولي مرة أخرى.", optHint:"مثلاً: لون القفص (الزبونة تختار واحداً) أو إضافات بسعر (أكل، ورد، نجارة…).", addChoiceGroup:"+ اختيار (مثل اللون)", addExtrasGroup:"+ إضافات بسعر", gOne:"اختيار إجباري (واحد)", gOpt:"اختيار اختياري (واحد)", gMany:"إضافات اختيارية", choiceName:"الخيار", extraPrice:"سعر إضافي", addChoice:"+ إضافة", delGroup:"حذف المجموعة", phColor:"لون القفص", phExtras:"إضافات", phChoice:"مثلاً: أصفر", phExtra:"مثلاً: أكل", pubChoose:"اختاري", pubFrom:"ابتداءً من", pubAddToOrder:"أضيفي للطلب", optMissing:"اختاري:", optNone:"بدون", optChoose:"اختاري", optAddExtra:"+ أضيفي إضافة…", supLbl:"الإضافة", bellTitle:"طلبات جديدة", stLabA:"الخاصية 1", stLabB:"الخاصية 2", stLabAPh:"مثلاً: اللون، النكهة، العطر", stLabBPh:"مثلاً: المقاس، الوزن، الحجم", stLabHint:"اختاري الكلمات المناسبة لمنتجك: كيك ← النكهة / الحجم ؛ ملابس ← اللون / المقاس. الزبونة ستشوف هذه الكلمات.", stValsHint:"افصلي القيم بفاصلة لإنشاء كل التركيبات مرة واحدة (مثلاً: شوكولا سوداء، شوكولا بيضاء — صغير، كبير). اتركيها فارغة إذا غير مستعملة.", stChoose:"اختاري", stock:"المخزون", stTitle:"إدارة المخزون", stRef:"المرجع", stFamily:"العائلة", stArticle:"المنتج", stColor:"اللون", stSize:"المقاس", stIn:"الكمية المشتراة", stSold:"الكمية المباعة", stRes:"محجوزة", stAvail:"المتوفّر للبيع", stNew:"+ إضافة للمخزون", stBuy:"+ شراء", stBuyQ:"الكمية المشتراة المراد إضافتها", stEdit:"تعديل", stDel:"حذف", stDelQ:"حذف هذا السطر من المخزون؟", stEmpty:"لا يوجد مخزون بعد. أضيفي مشترياتك: اختاري المنتج والألوان والمقاسات والكمية المشتراة.", stProduct:"المنتج (من منتجاتي)", stColors:"الألوان", stSizes:"المقاسات", stMultiHint:"افصلي بفاصلة لإنشاء كل التركيبات مرة واحدة (مثلاً: أحمر، أزرق — S، M، L). اتركيها فارغة إذا بدون لون / مقاس.", stQtyEach:"الكمية المشتراة (لكل سطر)", stSaved:"تم حفظ المخزون", stNoProducts:"أضيفي منتجاتك أولاً من «منتجاتي».", stExport:"تصدير (Excel)", stSearch:"ابحثي بالمرجع، المنتج، اللون…", stKTotal:"الأصناف", stKStock:"القطع المتوفّرة", stKLow:"مخزون منخفض", stKOut:"نفدت", stLowHint:"المحجوزة = طلبات بالانتظار. تصبح «مباعة» عند التأكيد (قيد التوصيل) وترجع للمخزون إذا رُفض الطلب.", stDup:"هذه التركيبة موجودة مسبقاً لهذا المنتج.", stChooseColor:"اختاري اللون", stChooseSize:"اختاري المقاس", stPickVariant:"اختاري الخيارات أولاً.", mySettings:"الإعدادات", stockLbl:"الكمية في المخزون", stockHint:"اتركيها فارغة إذا كانت غير محدودة. تنقص الكمية مع كل طلب إلكتروني وترجع إذا رُفض الطلب.", stockShort:"المخزون", outOfStock:"نفدت الكمية", lowStock:"قاربت على النفاد", leftN:"باقي", lowStockBanner:"⚠️ مخزون منخفض:", qtyPh:"الكمية", outErr:"عذراً، الكمية المطلوبة لم تعد متوفرة. تم تحديث الصفحة.", langLbl:"اللغة", logoLbl:"شعار المتجر", logoPick:"تغيير الشعار", logoSaved:"تم حفظ الشعار", accountMenu:"حسابي", newTag:"جديد", notifSec:"الإشعارات", notifHint:"وصّلي إشعار على هذا الهاتف مع كل طلب جديد، حتى لو التطبيق مسكّر.", notifOn:"مفعّلة على هذا الجهاز ✓", notifOff:"غير مفعّلة على هذا الجهاز", notifEnable:"🔔 تفعيل الإشعارات", notifDisable:"إيقاف", notifDenied:"الإشعارات محظورة: اسمحي بها لهذا الموقع من إعدادات المتصفح.", notifUnsupported:"هذا المتصفح لا يدعم الإشعارات.", notifIos:"على الآيفون: أضيفي دفتر للشاشة الرئيسية أولاً (مشاركة ▸ إضافة إلى الشاشة الرئيسية)، ثم افتحيه من الأيقونة.", notifDone:"تم تفعيل الإشعارات", notifErr:"تعذّر التفعيل", notifPushSvc:"خدمة الإشعارات في الهاتف لا تستجيب. استعملي Google Chrome (وليس Brave أو متصفح Mi)، وتأكدي أن إشعارات Chrome مسموحة من إعدادات الهاتف وأن Google Play Services محدّثة، ثم أعيدي المحاولة.", choiceLbl:"الاختيار", chooseSup:"اختاري الإضافة", chooseChoice:"اختاري", optRequired:"إجباري", optsLbl:"خيارات", optsCount:"خيارات", delSeller:"حذف", delSellerQ:"حذف هذا المتجر نهائياً مع كل بياناته (الطلبات، الزبائن، المنتجات، المندوبين، الدفعات)؟ لا يمكن التراجع عن هذا.", delSellerYes:"نعم، احذف", sellerDeleted:"تم حذف المتجر",
    aDash:"لوحة المتابعة", aSellers:"المشتركات", aPays:"الدفعات", aSettings:"الإعدادات", kTotal:"المتاجر المسجلة", kPaying:"مشتركات يدفعن",
    kTrial:"في الفترة التجريبية", kToApprove:"بانتظار الموافقة", kLate:"متأخرات / غير مدفوع", kSusp:"موقوفة", kMonthRev:"المحصّل هذا الشهر", kTotalRev:"المحصّل الإجمالي",
    kMrr:"الدخل الشهري المتوقع", kPending:"دفعات للتحقق", endingSoon:"اشتراكات أو فترات تجريبية تنتهي خلال 7 أيام", nothingSoon:"لا شيء خلال الأيام السبعة القادمة.",
    lateList:"المتاجر المتأخرة", noneLate:"لا توجد متاجر متأخرة.", details:"التفاصيل", hide2:"إخفاء", exportCsv:"تصدير (Excel/CSV)",
    lastOrder:"آخر طلب", lastLogin:"آخر دخول", joined:"تاريخ التسجيل", sales30:"المبيعات المسلّمة (30 يوماً)", totalPaid:"مجموع المدفوع",
    productsN:"منتجات", customersN:"زبائن", driversN:"سائقين", ordersTotal:"طلب إجمالاً", never:"أبداً", allSt:"الكل",
    contactUs:"تواصلي معنا", contactHint:"عندك سؤال أو مشكلة؟ فريق دفتر بيردّ عليكِ.", writeEmail:"أرسلي إيميل",
    sellersCount:"بائعات", totalDue:"مجموع العمولات", loading:"جارٍ التحميل…"
  }
};
const JO = [
  ["عمّان","Amman","العبدلي، وسط البلد، جبل عمان، جبل اللويبدة، جبل الحسين، جبل القلعة، جبل النزهة، جبل القصور، جبل التاج، جبل النظيف، جبل الأشرفية، جبل الجوفة، المحطة، الوحدات، الشميساني، العبدلي، عبدون، الصويفية، دير غبار، أم أذينة، الرابية، الدوار السابع، الدوار الثامن، عرجان، حي نزال، الجاردنز، تلاع العلي، أم السماق، خلدا، دابوق، الجبيهة، صويلح، شفا بدران، أبو نصير، طبربور، ماركا الشمالية، ماركا الجنوبية، الهاشمي الشمالي، الهاشمي الجنوبي، النصر، الوحدات، الأشرفية، المقابلين، القويسمة، أبو علندا، الجويدة، اليادودة، خريبة السوق، جاوا، البنيات، طريق المطار، مرج الحمام، الكرسي، بدر الجديدة، البيادر، وادي السير، ضاحية الرشيد، ضاحية الأمير حسن، ضاحية الأمير راشد، ضاحية الياسمين، ضاحية الحاج حسن، الجندويل، أم نوارة، المدينة الرياضية، الرونق، الظهير، أبو السوس، الكمالية، حي الصحابة، شارع المدينة المنورة، شارع مكة، عين غزال، أم قصير، حي الطفايلة، رأس العين، جبل المريخ، ماحص، الفحيص، ناعور، سحاب، الموقر، الجيزة، أم البساتين، القسطل، المشقر"],
  ["الزرقاء","Zarqa","وسط البلد، الزرقاء الجديدة، حي معصوم، الغويرية، حي الأمير محمد، حي الأمير حسن، جبل طارق، جبل الأمير فيصل، حي الحسين، حي الجندي، حي رمزي، البتراوي، شومر، الزواهرة، مدينة الشرق، حي الزواهرة، عوجان، الهاشمية، الضليل، الأزرق، بيرين، السخنة، الظليل"],
  ["الرصيفة","Russeifa","وسط الرصيفة، حي الرشيد، ياجوز، حي الجعفر، جبل الأمير فيصل، حي الأمير حسن، الرصيفة الجنوبية، حي الحسين، حي الاسكان، مخيم حطين"],
  ["إربد","Irbid","وسط البلد، الحي الشرقي، الحي الشمالي، الحي الجنوبي، الحي الغربي، حي التركمان، حي الأبرار، شارع الجامعة، شارع الثلاثين، شارع الهاشمي، حي النزهة، البارحة، الحصن، ايدون، بيت راس، حوارة، الصريح، النعيمة، كفر يوبا، سال، المزار الشمالي، كفرسوم، الطيبة، دير أبي سعيد، بني كنانة"],
  ["الرمثا","Ramtha","وسط الرمثا، الحي الشرقي، الحي الغربي، الحي الشمالي، الحي الجنوبي، الطرة، الشجرة، عمراوة"],
  ["السلط","Salt","وسط البلد، الجدعة، الميدان، السلالم، البقعة، عين الباشا، صافوط، زي، العيزرية، أم جوزة، علان، يرقا، الشونة الجنوبية، دير علا، البحر الميت"],
  ["مادبا","Madaba","وسط البلد، الحي الشرقي، الحي الغربي، حي الأمير حمزة، ماعين، ذيبان، مليح، جرينة، الفيصلية، حنينا، لب"],
  ["جرش","Jerash","وسط البلد، سوف، ساكب، برما، الكتة، المصطبة، بليلا، النبي هود، كفر خل، مخيم غزة"],
  ["عجلون","Ajloun","وسط البلد، عنجرة، كفرنجة، عين جنا، صخرة، عبين، عبلين، راسون، الهاشمية"],
  ["المفرق","Mafraq","وسط البلد، الحي الجنوبي، حي الحسين، الخالدية، رحاب، الصالحية، بلعما، الزعتري، سما السرحان، حوشا، الرويشد، الصفاوي"],
  ["الكرك","Karak","وسط البلد، الثنية، المرج، مؤتة، المزار الجنوبي، القصر، الربة، غور الصافي، عي، فقوع، الأغوار الجنوبية"],
  ["الطفيلة","Tafilah","وسط البلد، العين البيضاء، بصيرا، الحسا، العيص، غرندل"],
  ["معان","Ma'an","وسط البلد، وادي موسى (البتراء)، الشوبك، الحسينية، أذرح"],
  ["العقبة","Aqaba","وسط البلد، المنطقة الأولى، المنطقة الثانية، المنطقة الثالثة، المنطقة الرابعة، المنطقة الخامسة، المنطقة السادسة، المنطقة السابعة، المنطقة الثامنة، المنطقة التاسعة، المنطقة العاشرة، الشلالة، الكرامة، الرمال، المحدود، الشامية، القويرة، الديسة"],
  ["الأغوار الشمالية","Northern Jordan Valley","الشونة الشمالية، المشارع، وادي الريان، الكريمة، الشيخ حسين"]
].map(([ar, la, s]) => ({ar, la, areas:[...new Set(s.split("، ").map(x => x.trim()).filter(Boolean))]}));
const SEP = " – ";
function apParse(v) {
  v = String(v || "").trim(); if (!v) return {city:"", area:"", other:""};
  const i = v.indexOf(SEP), c0 = i > 0 ? v.slice(0, i) : v, rest = i > 0 ? v.slice(i + SEP.length) : "";
  const c = JO.find(x => x.ar === c0);
  if (c) return rest ? (c.areas.includes(rest) ? {city:c.ar, area:rest, other:""} : {city:c.ar, area:"__other", other:rest}) : {city:c.ar, area:"", other:""};
  const hit = JO.find(x => x.areas.includes(v));
  return hit ? {city:hit.ar, area:v, other:""} : {city:"__other", area:"", other:v};
}
function apValue(p) {
  if (p.city === "__other") return p.other.trim();
  if (!p.city) return "";
  if (p.area === "__other") return p.other.trim() ? p.city + SEP + p.other.trim() : p.city;
  return p.area ? p.city + SEP + p.area : p.city;
}
const apOk = p => p.city === "__other" ? !!p.other.trim() : !!p.city && (p.area === "__other" ? !!p.other.trim() : !!p.area);
const cityLbl = c => lang === "ar" ? c.ar : `${c.la} · ${c.ar}`;
function apAreaOpts(p) {
  const c = JO.find(x => x.ar === p.city);
  if (!c) return "";
  return `<option value="" ${!p.area ? "selected" : ""} disabled>${esc(t("chooseArea"))}</option>` +
    c.areas.map(a => `<option ${p.area === a ? "selected" : ""}>${esc(a)}</option>`).join("") +
    `<option value="__other" ${p.area === "__other" ? "selected" : ""}>${esc(t("otherArea"))}</option>`;
}
function areaPick(id, value) {
  const p = apParse(value);
  return `<div class="areapick" data-ap-for="${id}"><input type="hidden" id="${id}" value="${esc(apValue(p))}" data-ok="${apOk(p) ? 1 : ""}">
    <div class="grid2">
      <div class="field"><label>${esc(t("city"))}</label><select data-ap="city"><option value="" ${!p.city ? "selected" : ""} disabled>${esc(t("chooseCity"))}</option>${JO.map(c => `<option value="${esc(c.ar)}" ${p.city === c.ar ? "selected" : ""}>${esc(cityLbl(c))}</option>`).join("")}<option value="__other" ${p.city === "__other" ? "selected" : ""}>${esc(t("otherCity"))}</option></select></div>
      <div class="field" ${p.city && p.city !== "__other" ? "" : "hidden"} data-ap-box="area"><label>${esc(t("area"))}</label><select data-ap="area">${apAreaOpts(p)}</select></div></div>
    <input data-ap="other" maxlength="60" placeholder="${esc(t(p.city === "__other" ? "typePlace" : "typeArea"))}" value="${esc(p.other)}" ${p.city === "__other" || p.area === "__other" ? "" : "hidden"} style="margin-top:8px"></div>`;
}
function apUpdate(box, changed) {
  const cs = box.querySelector('[data-ap="city"]'), as = box.querySelector('[data-ap="area"]'), ot = box.querySelector('[data-ap="other"]'), h = box.querySelector('input[type=hidden]');
  const p = {city:cs.value, area:changed === "city" ? "" : as.value, other:ot.value};
  if (changed === "city") { as.innerHTML = apAreaOpts(p); ot.value = ""; p.other = ""; }
  box.querySelector('[data-ap-box="area"]').hidden = !p.city || p.city === "__other";
  ot.hidden = !(p.city === "__other" || p.area === "__other");
  ot.placeholder = t(p.city === "__other" ? "typePlace" : "typeArea");
  if (changed !== "other" && !ot.hidden) ot.focus();
  h.value = apValue(p); h.dataset.ok = apOk(p) ? "1" : "";
  h.dispatchEvent(new Event("input", {bubbles:true}));
}
document.addEventListener("change", e => { const a = e.target.dataset && e.target.dataset.ap; if (a === "city" || a === "area") apUpdate(e.target.closest(".areapick"), a); });
document.addEventListener("input", e => { if (e.target.dataset && e.target.dataset.ap === "other") apUpdate(e.target.closest(".areapick"), "other"); });
const BANKS = ["Arab Bank · البنك العربي","Housing Bank · بنك الإسكان","Jordan Islamic Bank · البنك الإسلامي الأردني","Jordan Ahli Bank · البنك الأهلي الأردني","Cairo Amman Bank · بنك القاهرة عمان","Bank of Jordan · بنك الأردن","Capital Bank · كابيتال بنك","Bank al Etihad · بنك الاتحاد","Jordan Kuwait Bank · البنك الأردني الكويتي","Safwa Islamic Bank · بنك صفوة الإسلامي","Arab Jordan Investment Bank · بنك الاستثمار العربي الأردني","Jordan Commercial Bank · البنك التجاري الأردني","Invest Bank · البنك الاستثماري","Islamic International Arab Bank · البنك العربي الإسلامي الدولي","Société Générale Jordanie · بنك سوسيتيه جنرال","Other · أخرى"];
const NEXT = {pending:"shipping", shipping:"delivered"};
const PREV = {shipping:"pending", delivered:"shipping", refused:"pending"};
const LOCALE = {ar:"ar-JO", fr:"fr-FR", en:"en-GB"};

/* ------------------------------------------------------------------ état */
let lang = "ar";
try { const s = localStorage.getItem("daftar-lang"); if (T[s]) lang = s; } catch (e) {}
const nowMonth = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
const S = {
  view:"loading", user:null, profile:null, settings:{rate:3, bank:"", holder:"", iban:"", cliq:""},
  orders:[], customers:[], payments:[], products:[], drivers:[], assign:null,
  tab:"home", status:"all", q:"", custFilter:null, confirmDel:null, month:nowMonth(), subMonths:1,
  auth:{mode:"login", err:"", msg:"", busy:false},
  admin:{month:nowMonth(), rows:[], pays:[], loaded:false}
};
let sb = null, F = null, C = null, W = null, loadedFor = null;
let recovering = /type=recovery/.test(location.hash);
const DRIVER_TOKEN = (new URLSearchParams(location.search).get("driver") || "").replace(/[^a-f0-9]/g, "");
let DRV = null;
const driverUrl = tok => SITE + "?driver=" + tok;
const TRACK_TOKEN = (new URLSearchParams(location.search).get("track") || "").replace(/[^a-f0-9]/g, "");
const PATH_SLUG = (/^\/([a-z0-9-]{3,40})\/?$/i.exec(location.pathname) || [])[1] || "";
let SHOP_SLUG = (new URLSearchParams(location.search).get("shop") || (["index", "login"].includes(PATH_SLUG.toLowerCase()) ? "" : PATH_SLUG)).toLowerCase().replace(/[^a-z0-9-]/g, "");
const SITE = location.origin + "/";
let PR = null, PUB = null, pollTimer = null;
const shopUrl = slug => SITE + encodeURIComponent(slug || "");

/* ------------------------------------------------------------------ outils */
const t = k => (T[lang] && T[lang][k]) ?? T.fr[k] ?? k;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => (Math.round((+n || 0) * 1000) / 1000).toFixed(3).replace(/\.?0+$/, "");
const itemsTotal = items => (items || []).reduce((s, i) => s + (+i.qty || 0) * (+i.price || 0), 0);
const orderTotal = o => itemsTotal(o.items) + (+o.delivery_fee || 0) - (+o.discount || 0);
const fmtShort = d => new Date(d).toLocaleDateString(LOCALE[lang], {day:"numeric", month:"short"});
const monthOf = ts => { const d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
function waNumber(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "962" + d.slice(1);
  else if (d.length === 9 && d.startsWith("7")) d = "962" + d;
  return d;
}
function socialUrl(v, kind) {
  v = String(v || "").trim(); if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  if (/^(www\.|vm\.)?(facebook|fb|instagram|tiktok)\.com/i.test(v)) return "https://" + v;
  v = v.replace(/^@/, "");
  return (kind === "ig" ? "https://instagram.com/" : kind === "tt" ? "https://www.tiktok.com/@" : "https://facebook.com/") + encodeURIComponent(v);
}
function ibanValid(v) {
  const x = String(v || "").replace(/\s/g, "").toUpperCase();
  if (!/^JO\d{2}[A-Z]{4}\d{4}[A-Z0-9]{18}$/.test(x)) return false;
  const r = (x.slice(4) + x.slice(0, 4)).replace(/[A-Z]/g, c => c.charCodeAt(0) - 55);
  let m = 0; for (const ch of r) m = (m * 10 + +ch) % 97; return m === 1;
}
const fmtIban = v => String(v || "").replace(/\s/g, "").toUpperCase().replace(/(.{4})/g, "$1 ").trim();
function fmtDue(iso) {
  if (!iso) return "";
  const k = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  const now = new Date(), tm = new Date(); tm.setDate(tm.getDate() + 1);
  if (iso === k(now)) return t("today");
  if (iso === k(tm)) return t("tomorrow");
  return new Date(iso + "T12:00:00").toLocaleDateString(LOCALE[lang], {weekday:"short", day:"numeric", month:"short"});
}
function toast(msg) { const el = $("toast"); el.textContent = msg; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => el.hidden = true, 2600); }
async function guarded(fn, okMsg) {
  try { await fn(); if (okMsg) toast(okMsg); return true; }
  catch (e) { console.error(e); toast(t("err")); return false; }
}
const must = r => { if (r.error) throw r.error; return r.data; };

/* ------------------------------------------------------------------ WhatsApp */
function waText(o) {
  const P = S.profile || {};
  const n = o.customer_name || "", no = "#" + o.no, tot = money(orderTotal(o)) + " د.أ";
  let m;
  if (o.status === "pending") m = `مرحباً ${n}، استلمنا طلبك رقم ${no} بقيمة ${tot}. سنبلغك عند خروجه للتوصيل. شكراً لك!`;
  else if (o.status === "shipping") m = `مرحباً ${n}، طلبك رقم ${no} خرج للتوصيل وسيصلك قريباً. المبلغ المطلوب: ${tot}.`;
  else m = `شكراً ${n} على طلبك رقم ${no}! نتمنى أن ينال إعجابك، ويسعدنا خدمتك مرة أخرى.`;
  if (o.payment === "cliq" && P.cliq && o.status !== "delivered") m += `\nللدفع عبر كليك: ${P.cliq}`;
  if (o.track_token && o.status !== "delivered") m += `\nتتبّعي طلبك من هنا: ${trackUrl(o.track_token)}`;
  if (P.shop_name) m += `\n— ${P.shop_name}`;
  const ig = socialUrl(P.instagram, "ig"); if (ig && o.status === "delivered") m += `\n${ig}`;
  return m;
}

/* ------------------------------------------------------------------ données */
/* ---- badge « nouvelles commandes » (cloche + pastille rouge + icône de l'appli) ---- */
const seenKey = () => "daftar-seen-" + (S.user ? S.user.id : "");
function lastSeen() { try { return localStorage.getItem(seenKey()) || ""; } catch (e) { return ""; } }
function setSeen(v) { try { localStorage.setItem(seenKey(), v); } catch (e) {} }
const unseenOrders = () => { const ls = lastSeen(); return ls ? S.orders.filter(o => o.source === "shop" && String(o.created_at) > ls) : []; };
function initSeen() { if (!lastSeen()) setSeen(S.orders.length ? String(S.orders.reduce((m, o) => String(o.created_at) > m ? String(o.created_at) : m, "")) : new Date().toISOString()); }
async function syncBadge() {
  const n = unseenOrders().length;
  document.title = (n ? "(" + n + ") " : "") + "Daftar";
  try { if (navigator.setAppBadge) { if (n) await navigator.setAppBadge(n); else await navigator.clearAppBadge(); } } catch (e) {}
  try { const c = await caches.open("daftar-badge"); await c.put("./badge-count", new Response(String(n))); } catch (e) {}
}
function markSeen() { const ids = unseenOrders(); if (!ids.length) return;
  S.justSeen = new Set(ids.map(o => o.id)); setSeen(String(ids.reduce((m, o) => String(o.created_at) > m ? String(o.created_at) : m, lastSeen()))); syncBadge(); }
const isNewO = o => (S.justSeen && S.justSeen.has(o.id)) || (o.source === "shop" && lastSeen() && String(o.created_at) > lastSeen());
function bellBtn() { const n = unseenOrders().length;
  return `<button type="button" class="bell ${n ? "ring" : ""}" data-act="bell" title="${esc(t("bellTitle"))}" aria-label="${esc(t("bellTitle"))}${n ? " (" + n + ")" : ""}">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
    ${n ? `<span class="bell-n num">${n > 99 ? "99+" : n}</span>` : ""}</button>`; }

async function loadAll() {
  S.view = "loading"; render();
  try {
    const cl = await sb.rpc("claim_invite"); if (cl.data && cl.data.conflict) setTimeout(() => toast(t("tmConflict")), 1500);
    const me = must(await sb.from("profiles").select("*").eq("id", S.user.id).single());
    S.me = me; S.staff = !!me.member_of; S.shopId = me.member_of || S.user.id;
    const uid = S.shopId;
    const [p, st, o, c, pay, prod, drv, stk, prm, tm] = await Promise.all([
      sb.from("profiles").select("*").eq("id", uid).single(),
      sb.from("app_settings").select("*").eq("id", 1).single(),
      sb.from("orders").select("*").eq("seller_id", uid).order("created_at", {ascending:false}).limit(1000),
      sb.from("customers").select("*").eq("seller_id", uid).order("name"),
      sb.from("payments").select("*").eq("seller_id", uid).order("created_at", {ascending:false}),
      sb.from("products").select("*").eq("seller_id", uid).order("sort").order("created_at"),
      sb.from("drivers").select("*").eq("seller_id", uid).order("created_at"),
      sb.from("stock_items").select("*").eq("seller_id", uid).order("created_at"),
      sb.from("promo_codes").select("*").eq("seller_id", uid).order("created_at"),
      S.staff ? Promise.resolve({data:[]}) : sb.from("team").select("*").eq("shop_id", uid).order("created_at")
    ]);
    S.profile = must(p); S.settings = must(st) || S.settings;
    S.orders = must(o) || []; initSeen(); syncBadge(); S.customers = must(c) || []; S.payments = must(pay) || []; S.products = must(prod) || []; S.drivers = must(drv) || []; S.stock = (stk && !stk.error && stk.data) || []; S.promos = (prm && !prm.error && prm.data) || []; S.team = (tm && !tm.error && tm.data) || [];
    startPolling();
    const ul = S.staff ? me.lang : S.profile.lang; if (ul && T[ul]) setLangLocal(ul);
    S.view = recovering ? "recovery" : (S.profile.shop_name ? "app" : "setup");
    S.tab = "home"; S.admin.loaded = false;
  } catch (e) {
    console.error(e); S.view = "auth"; S.auth.err = t("err") + " [" + (e && (e.message || e.code) || e) + "]";
  }
  render();
}
async function loadAdmin() {
  try {
    const [rows, pays] = await Promise.all([
      sb.rpc("admin_sellers"),
      sb.from("payments").select("*").order("created_at", {ascending:false}).limit(1000)
    ]);
    S.admin.rows = must(rows) || []; S.admin.pays = must(pays) || []; S.admin.loaded = true;
    const wl = await sb.from("waitlist").select("*").order("created_at", {ascending:false}).limit(2000);
    S.admin.wait = wl.error ? null : (wl.data || []);
  } catch (e) { console.error(e); toast(t("err")); }
  if (S.tab === "admin") render();
}
const upsertLocal = (arr, row) => { const i = arr.findIndex(x => x.id === row.id); if (i >= 0) arr[i] = row; else arr.unshift(row); };

/* ------------------------------------------------------------------ rendu */
function setLangLocal(l) { lang = l; try { localStorage.setItem("daftar-lang", l); } catch (e) {} }
function langSwitch() {
  return `<div class="lang" role="group" aria-label="Language">
    ${["ar","en","fr"].map(k => `<button type="button" data-act="lang" data-l="${k}" aria-pressed="${lang===k}">${k==="ar"?"عربي":k.toUpperCase()}</button>`).join("")}</div>`;
}
function avatar(P, size) {
  const name = (P && P.shop_name) || (S.user && S.user.email) || "?";
  const ini = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return P && P.logo_url ? `<span class="avatar" style="--s:${size}px"><img src="${esc(P.logo_url)}" alt=""></span>` : `<span class="avatar ini" style="--s:${size}px">${esc(ini)}</span>`;
}
function header() {
  const P = S.profile || {};
  return `<header class="top apphead">
    <div class="acct">
      <button type="button" class="acct-btn" id="acct-btn" aria-haspopup="true" aria-expanded="false" title="${esc(t("accountMenu"))}">
        ${avatar(P, 40)}<span class="acct-name">${S.staff ? `<small class="staffbadge">👥 ${esc(t("tmStaffOf"))}</small>` : ""}<b>${esc(P.shop_name || "Daftar")}</b><small>Daftar · ${esc(t("brand"))}</small></span>
        <svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="acct-menu" id="acct-menu" hidden>
        <div class="acct-mail" dir="ltr">${esc(S.user ? S.user.email : "")}</div>
        ${S.view === "app" ? `<button type="button" class="acct-item" data-act="go-space"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>${esc(t("mySettings"))}</button>` : ""}
        <div class="acct-lang"><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>${esc(t("langLbl"))}</span>${langSwitch()}</div>
        <hr>
        <button type="button" class="acct-item danger" data-act="logout"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>${esc(t("logout"))}</button>
      </div>
    </div>
    <div class="hdr-r">${S.view === "app" && P.shop_name ? bellBtn() : ""}</div></header>`;
}
document.addEventListener("click", e => {
  const btn = e.target.closest && e.target.closest("#acct-btn"), menu = $("acct-menu");
  if (!menu) return;
  if (btn) { const open = menu.hidden; menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); return; }
  if (!e.target.closest(".acct-menu")) { menu.hidden = true; const b = $("acct-btn"); if (b) b.setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("acct-menu")) $("acct-menu").hidden = true; });
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const app = $("app");
  app.classList.toggle("wide", S.view === "app" && S.tab === "stock");
  $("fab").hidden = !(S.view === "app" && (S.tab === "home" || (S.tab === "orders" && !S.oid)));
  document.body.classList.toggle("has-bnav", S.view === "app");
  $("fab").innerHTML = `<span aria-hidden="true" style="font-size:18px;line-height:1">+</span> ${esc(t("newOrder"))}`;
  if (S.view === "config") { app.innerHTML = `<div class="auth"><p class="logo">Daftar<b>.</b></p><div class="banner">${esc(t("configMissing"))}</div></div>`; return; }
  if (S.view === "loading") { app.innerHTML = skel("app"); return; }
  app.classList.toggle("lpwrap", S.view === "landing");
  if (S.view === "landing") { renderLanding(); return; }
  if (S.view === "auth" || S.view === "recovery") { renderAuth(); return; }
  if (S.view === "setup") { app.innerHTML = header() + `<div id="onboard"></div>`; renderSetup(); return; }

  const isAdmin = S.profile && S.profile.role === "admin";
  const tabs = ["home", "orders", "products", "stock", "more", "dash", "customers", "drivers", "reviews", "expenses", "help"].concat(isAdmin ? ["admin"] : []);
  if (!tabs.includes(S.tab) && S.tab !== "space") S.tab = "home";
  const cnt = s => S.orders.filter(o => o.status === s).length;
  const sub = {dash:"dash", customers:"customers", drivers:"drivers", space:"space", admin:"adminTab", reviews:"rvTab", expenses:"exTab", help:"hpTab"}[S.tab];
  app.innerHTML = header() + bottomNav() + subBanner() + (sub ? `<div class="subhead"><button type="button" class="btn ghost backbtn" data-act="tab" data-k="more">${ico("back", 20)} ${esc(t("navMore"))}</button><h2>${esc(t(sub))}</h2></div>` : "") + `
    <div class="toolbar" id="toolbar"></div>
    <div class="list" id="list"></div>`;
  if (S.tab === "orders") renderOrders();
  else if (S.tab === "home") renderHome();
  else if (S.tab === "more") renderMore();
  else if (S.tab === "reviews") renderReviews();
  else if (S.tab === "expenses") renderExpenses();
  else if (S.tab === "help") renderHelp();
  else if (S.tab === "customers") renderCustomers();
  else if (S.tab === "products") renderProducts();
  else if (S.tab === "drivers") renderDrivers();
  else if (S.tab === "space") renderSpace();
  else if (S.tab === "stock") renderStock();
  else if (S.tab === "dash") renderDash();
  else renderAdmin();
}

/* ------------------------------------------------------------------ connexion */
const ACTS = ["shop", "restaurant", "cafe", "supermarket", "beauty", "pharmacy", "other"];
function kindChoice() {
  return `<div class="kindq"><h2 class="sec">${esc(t("kQ"))}</h2>
    <button type="button" class="kindcard" data-act="kind" data-v="home"><span class="ki">${ico("home", 28)}</span><span><b>${esc(t("kHome"))}</b><small>${esc(t("kHomeX"))}</small></span>${ico("chev", 18)}</button>
    <button type="button" class="kindcard" data-act="kind" data-v="biz"><span class="ki biz">${ico("stock", 28)}</span><span><b>${esc(t("kBiz"))}</b><small>${esc(t("kBizX"))}</small></span>${ico("chev", 18)}</button></div>`;
}
function waitForm() {
  const W0 = S.wl || (S.wl = {biz:"", owner:"", act:"shop", city:"", phone:"", email:"", branches:"1", note:"", err:"", busy:false, done:false});
  if (W0.done) return `<div class="wldone"><span class="eic">${ico("check", 34)}</span><h2>${esc(t("wlThanks"))}</h2><p>${esc(t("wlThanksX"))}</p>
    <div class="eacts"><button type="button" class="btn primary" data-act="kind" data-v="home">${esc(t("wlTry"))}</button><button type="button" class="btn ghost" data-act="kind" data-v="">${esc(t("kBack"))}</button></div></div>`;
  return `<div class="kindtag biz">${ico("stock", 18)} ${esc(t("kBiz"))} <button type="button" class="linkbtn" data-act="kind" data-v="">${esc(t("kChange"))}</button></div>
    <div class="wlintro"><b>${esc(t("wlTitle"))}</b><p>${esc(t("wlIntro"))}</p></div>
    <form id="wlform" class="pform" novalidate>
      <div class="field"><label for="wl-biz">${esc(t("wlBiz"))} *</label><input id="wl-biz" value="${esc(W0.biz)}" maxlength="80" autocomplete="organization"></div>
      <div class="grid2"><div class="field"><label for="wl-act">${esc(t("wlAct"))}</label><select id="wl-act">${ACTS.map(a => `<option value="${a}" ${W0.act === a ? "selected" : ""}>${esc(t("act_" + a))}</option>`).join("")}</select></div>
        <div class="field"><label for="wl-city">${esc(t("wlCity"))}</label><select id="wl-city"><option value="">—</option>${JO.map(c => `<option value="${esc(c.ar)}" ${W0.city === c.ar ? "selected" : ""}>${esc(cityLbl(c))}</option>`).join("")}</select></div></div>
      <div class="grid2"><div class="field"><label for="wl-owner">${esc(t("wlOwner"))}</label><input id="wl-owner" value="${esc(W0.owner)}" maxlength="80" autocomplete="name"></div>
        <div class="field"><label for="wl-phone">${esc(t("wlPhone"))} *</label><input id="wl-phone" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(W0.phone)}" autocomplete="tel"></div></div>
      <div class="grid2"><div class="field"><label for="wl-email">${esc(t("email"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="wl-email" type="email" dir="ltr" value="${esc(W0.email)}" autocomplete="email"></div>
        <div class="field"><label for="wl-br">${esc(t("wlBranches"))}</label><input id="wl-br" type="number" min="1" max="999" class="num" value="${esc(W0.branches)}"></div></div>
      <div class="field"><label for="wl-note">${esc(t("wlNote"))} <span class="opt">(${esc(t("optional"))})</span></label><textarea id="wl-note" rows="2" maxlength="500" placeholder="${esc(t("wlNotePh"))}">${esc(W0.note)}</textarea></div>
      <input id="wl-web" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
      ${W0.err ? `<div class="err">${esc(W0.err)}</div>` : ""}
      <button type="submit" class="btn primary" ${W0.busy ? "disabled" : ""} style="justify-content:center">${esc(t("wlSend"))}</button></form>`;
}
function bindWaitForm() {
  const f = $("wlform"); if (!f) return; const W0 = S.wl;
  f.addEventListener("input", e => { const m = {"wl-biz":"biz","wl-owner":"owner","wl-phone":"phone","wl-email":"email","wl-br":"branches","wl-note":"note","wl-act":"act","wl-city":"city"}[e.target.id]; if (m) W0[m] = e.target.value; });
  f.addEventListener("change", e => { const m = {"wl-act":"act","wl-city":"city"}[e.target.id]; if (m) W0[m] = e.target.value; });
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (W0.busy) return;
    const ph = W0.phone.replace(/[^0-9+]/g, "");
    if (W0.biz.trim().length < 2) { W0.err = t("wlErrBiz"); render(); return; }
    if (ph.replace(/\D/g, "").length < 8) { W0.err = t("wlErrPhone"); render(); return; }
    W0.busy = true; W0.err = ""; render();
    const r = await sb.rpc("join_waitlist", {p_biz:W0.biz.trim(), p_owner:W0.owner.trim(), p_activity:W0.act, p_city:W0.city, p_phone:ph, p_email:W0.email.trim(),
      p_branches:Math.max(1, Math.floor(+W0.branches || 1)), p_note:W0.note.trim(), p_lang:lang, p_website:($("wl-web") || {}).value || ""});
    W0.busy = false;
    if (r.error) { const m = r.error.message || ""; W0.err = /bad_email/.test(m) ? t("wlErrEmail") : /bad_phone/.test(m) ? t("wlErrPhone") : /bad_name/.test(m) ? t("wlErrBiz") : t("err") + " [" + m + "]"; render(); return; }
    W0.done = true; render(); scrollTo({top:0});
  });
}
/* ------------------------------------------------------------------ page d'accueil Daftar (visiteuses non connectées) */
let PRICING = null;
async function loadPricing() { try { const r = await sb.rpc("public_pricing"); if (!r.error && r.data) { PRICING = r.data; if (S.view === "landing") render(); } } catch (e) {} }
function mockPhone() {
  const items = [["🍰", "#F6C7D1", "كيك الفراولة", "18"], ["👗", "#C9DDF2", "فستان صيفي", "25"], ["🌸", "#F9DDB5", "عطر الورد", "12"], ["🧁", "#D6EBD2", "كب كيك", "6"]];
  return `<div class="lp-phone" aria-hidden="true"><div class="lp-screen">
      <div class="lp-cover"></div><div class="lp-logo">ر</div><b class="lp-name">حلويات رنا</b><small class="lp-sl">✨ اطلبي بنقرة واحدة</small>
      <div class="lp-grid">${items.map(([e, c, n, p]) => `<div class="lp-it"><span style="background:${c}">${e}</span><i>${n}</i><b>${p} د.أ</b></div>`).join("")}</div>
      <div class="lp-cart">🛒 3 · 42 د.أ</div></div></div>
    <div class="lp-float f1"><span class="dotg"></span><div><b>${esc(t("lpF1"))}</b><small>#124 · 24 ${esc(t("cur"))}</small></div></div>
    <div class="lp-float f2"><small>${esc(t("lpF2"))}</small><b class="num" dir="ltr">+32%</b><span class="lp-bars"><i style="height:40%"></i><i style="height:55%"></i><i style="height:48%"></i><i style="height:72%"></i><i style="height:90%"></i></span></div>
    <div class="lp-float f3">🚚 <b>${esc(t("lpF3"))}</b></div>`;
}
function renderLanding() {
  const price = PRICING ? money(PRICING.price) : "5", trial = PRICING ? PRICING.trial_days : 30;
  const feats = [["products", "lpFt1", "lpFx1"], ["wa", "lpFt2", "lpFx2"], ["stock", "lpFt3", "lpFx3"], ["drivers", "lpFt4", "lpFx4"], ["cash", "lpFt5", "lpFx5"], ["dash", "lpFt6", "lpFx6"]];
  const who = ["lpW1", "lpW2", "lpW3", "lpW4", "lpW5", "lpW6"];
  const faq = [["lpQ1", "lpA1"], ["lpQ2", "lpA2"], ["lpQ3", "lpA3"], ["lpQ4", "lpA4"]];
  const start = (id) => `<form class="lp-start" data-start="${id}"><input type="email" dir="ltr" placeholder="${esc(t("lpEmail"))}" aria-label="${esc(t("email"))}" autocomplete="email"><button type="submit" class="btn primary">${esc(t("lpStart"))} ${ico("chev", 18)}</button></form>`;
  $("app").innerHTML = `<div class="lp">
    <header class="lp-nav"><p class="logo">Daftar<b>.</b></p><span class="spacer"></span>${langSwitch()}<button type="button" class="btn" data-act="land-login">${esc(t("login"))}</button></header>
    <section class="lp-hero">
      <div class="lp-copy"><span class="lp-kicker">🏠 ${esc(t("lpKicker"))}</span>
        <h1 class="lp-mega">${esc(t("lpH1a"))}<br><span>${esc(t("lpH1b"))}</span></h1>
        <p class="lp-sub">${esc(t("lpSub"))}</p>
        <p class="lp-price">${esc(t("lpTrial").replace("{d}", trial))} <b class="num">${esc(price)} ${esc(t("cur"))}</b> ${esc(t("lpPerMonth"))}</p>
        ${start("hero")}
        <small class="muted">${esc(t("lpNoCard"))}</small></div>
      <div class="lp-visual">${mockPhone()}</div>
    </section>
    <section class="lp-who"><h2 class="lp-h2">${esc(t("lpWhoT"))}</h2><div class="lp-chips">${who.map(k => `<span>${esc(t(k))}</span>`).join("")}</div></section>
    <section class="lp-steps"><h2 class="lp-h2">${esc(t("lpHowT"))}</h2><div class="lp-3">
      ${[1, 2, 3].map(i => `<div class="lp-step"><span class="lp-n">${i}</span><b>${esc(t("lpS" + i))}</b><p>${esc(t("lpSx" + i))}</p></div>`).join("")}</div></section>
    <section class="lp-block"><h2 class="lp-mega sm">${esc(t("lpBlockT"))}</h2><p>${esc(t("lpBlockX"))}</p><code dir="ltr">${esc(location.host)}/?shop=<b>rana-sweets</b></code></section>
    <section><h2 class="lp-h2">${esc(t("lpFeatT"))}</h2><div class="lp-feats">${feats.map(([i, a, b]) => `<div class="lp-feat"><span class="lp-fi">${ico(i, 24)}</span><b>${esc(t(a))}</b><p>${esc(t(b))}</p></div>`).join("")}</div></section>
    <section class="lp-pricing"><div class="lp-pcard"><span class="lp-kicker">${esc(t("lpPlan"))}</span>
      <div class="lp-amount"><b class="num">${esc(price)}</b> <span>${esc(t("cur"))} / ${esc(t("lpMonth"))}</span></div>
      <p class="muted">${esc(t("lpTrial").replace("{d}", trial))} …</p>
      <ul>${["lpI1", "lpI2", "lpI3", "lpI4", "lpI5"].map(k => `<li>${ico("check", 18)} ${esc(t(k))}</li>`).join("")}</ul>
      ${start("price")}</div></section>
    <section class="lp-faq"><h2 class="lp-h2">${esc(t("lpFaqT"))}</h2>${faq.map(([q, a]) => `<details><summary>${esc(t(q))}</summary><p>${esc(t(a))}</p></details>`).join("")}</section>
    <section class="lp-biz">${ico("stock", 28)}<div><b>${esc(t("lpBizT"))}</b><p>${esc(t("lpBizX"))}</p></div><button type="button" class="btn" data-act="land-biz">${esc(t("lpBizBtn"))} →</button></section>
    <footer class="lp-foot"><p class="logo">Daftar<b>.</b></p><small class="lglinks">${legalLinks()}</small><small class="muted">${esc(t("brand"))}${CFG.SUPPORT_EMAIL ? ` · <span dir="ltr">${esc(CFG.SUPPORT_EMAIL)}</span>` : ""}</small></footer>
  </div>`;
  document.querySelectorAll(".lp-start").forEach(f => f.addEventListener("submit", e => { e.preventDefault();
    const em = (f.querySelector("input").value || "").trim(); S.auth = {mode:"signup", kind:"", err:"", msg:"", busy:false, email:em}; S.view = "auth"; render(); scrollTo({top:0}); }));
  if (!PRICING) loadPricing();
}

function renderAuth() {
  const A = S.auth, rec = S.view === "recovery";
  const mode = rec ? "recovery" : A.mode;
  $("app").innerHTML = `<div class="auth">
    <div class="top" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><p class="logo">Daftar<b>.</b></p>${langSwitch()}</div>
    <p class="tag2">${esc(t("authTagline"))} <button type="button" class="linkbtn" data-act="to-landing">${esc(t("lpDiscover"))}</button></p>
    <section class="card setup" style="margin-top:18px">
      ${mode === "login" || mode === "signup" ? `<div class="seg2">
        <button type="button" data-act="auth-mode" data-m="login" aria-pressed="${mode==="login"}">${esc(t("login"))}</button>
        <button type="button" data-act="auth-mode" data-m="signup" aria-pressed="${mode==="signup"}">${esc(t("signup"))}</button></div>` : `<h2 class="sec">${esc(mode === "forgot" ? t("forgot") : t("setPassword"))}</h2>`}
      ${mode === "signup" && !A.kind ? kindChoice() : mode === "signup" && A.kind === "biz" ? waitForm() : `
      ${mode === "signup" ? `<div class="kindtag">${ico("home", 18)} ${esc(t("kHome"))} <button type="button" class="linkbtn" data-act="kind" data-v="">${esc(t("kChange"))}</button></div>` : ""}
      <form id="aform" class="pform" novalidate>
        ${mode !== "recovery" ? `<div class="field"><label for="au-email">${esc(t("email"))}</label><input id="au-email" type="email" dir="ltr" autocomplete="email" required value="${esc(A.email || "")}"></div>` : ""}
        ${mode !== "forgot" ? `<div class="field"><label for="au-pass">${esc(mode === "recovery" ? t("newPassword") : t("password"))}</label><input id="au-pass" type="password" dir="ltr" minlength="6" autocomplete="${mode==="login"?"current-password":"new-password"}" required>${mode !== "login" ? `<small class="hint">${esc(t("passwordHint"))}</small>` : ""}</div>` : ""}
        ${A.err ? `<div class="err">${esc(A.err)}</div>` : ""}
        ${A.msg ? `<div class="ok">${esc(A.msg)}</div>` : ""}
        <button type="submit" class="btn primary" ${A.busy ? "disabled" : ""} style="justify-content:center">${esc(mode==="login"?t("login"):mode==="signup"?t("signup"):mode==="forgot"?t("sendReset"):t("setPassword"))}</button>
        ${mode === "login" ? `<button type="button" class="linkbtn" data-act="auth-mode" data-m="forgot" style="align-self:flex-start">${esc(t("forgot"))}</button>` : ""}
        ${mode === "forgot" ? `<button type="button" class="linkbtn" data-act="auth-mode" data-m="login" style="align-self:flex-start">${esc(t("login"))}</button>` : ""}
      </form>`}</section>${CFG.SUPPORT_EMAIL ? `<p class="powered">${esc(t("contactUs"))} : <span dir="ltr">${esc(CFG.SUPPORT_EMAIL)}</span></p>` : ""}<p class="powered lglinks">${legalLinks()}</p></div>`;
  if (mode === "signup" && A.kind === "biz") { bindWaitForm(); return; }
  if (!$("aform")) return;
  $("aform").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("au-email") ? $("au-email").value.trim() : "", pass = $("au-pass") ? $("au-pass").value : "";
    A.err = ""; A.msg = ""; A.busy = true; render();
    try {
      if (mode === "login") {
        const r = await sb.auth.signInWithPassword({email, password:pass});
        if (r.error) { const m = String(r.error.message || ""); A.err = (/confirm/i.test(m) ? t("notConfirmed") : /invalid/i.test(m) ? t("authFail") : "") + " [" + m + "]"; }
      } else if (mode === "signup") {
        if (pass.length < 6) { A.err = t("passwordHint"); }
        else {
          const r = await sb.auth.signUp({email, password:pass});
          if (r.error) A.err = r.error.message;
          else if (!r.data.session) { A.msg = t("checkEmail"); A.mode = "login"; }
        }
      } else if (mode === "forgot") {
        const r = await sb.auth.resetPasswordForEmail(email, {redirectTo: SITE});
        if (r.error) A.err = r.error.message; else A.msg = t("resetSent");
      } else {
        if (pass.length < 6) A.err = t("passwordHint");
        else {
          const r = await sb.auth.updateUser({password:pass});
          if (r.error) A.err = r.error.message;
          else { toast(t("passwordChanged")); recovering = false; history.replaceState(null, "", location.pathname); S.view = "loading"; setTimeout(() => { if (S.user) loadAll(); }, 0); }
        }
      }
    } catch (err) { console.error(err); A.err = t("err") + " [" + (err && err.message || err) + "]"; }
    A.busy = false; if (S.view === "auth" || S.view === "recovery") render();
  });
}

/* ------------------------------------------------------------------ paramétrage */
function renderSetup() {
  if (!W) { const P = S.profile || {}; W = {step:1, shop_name:P.shop_name||"", whatsapp:P.whatsapp||"", facebook:P.facebook||"", instagram:P.instagram||"", cliq:P.cliq||"", err:""}; }
  const opt = `<span class="opt">(${esc(t("optional"))})</span>`;
  const langBtn = (k, l) => `<button type="button" class="langcard" data-act="lang" data-l="${k}" aria-pressed="${lang===k}">${l}</button>`;
  let body = "";
  if (W.step === 1) body = `<h3 class="sec">${esc(t("stLang"))}</h3><div class="langcards">${langBtn("ar","العربية")}${langBtn("en","English")}${langBtn("fr","Français")}</div>`;
  if (W.step === 2) body = `<h3 class="sec">${esc(t("stShop"))}</h3>
    <div class="field"><label for="w-name">${esc(t("shopName"))}</label><input id="w-name" value="${esc(W.shop_name)}" autocomplete="organization"></div>
    <div class="field"><label for="w-wa">${esc(t("waNum"))}</label><input id="w-wa" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(W.whatsapp)}"></div>`;
  if (W.step === 3) body = `<h3 class="sec">${esc(t("stLinks"))}</h3>
    <div class="field"><label for="w-fb">${esc(t("facebook"))} ${opt}</label><input id="w-fb" dir="ltr" placeholder="facebook.com/..." value="${esc(W.facebook)}"></div>
    <div class="field"><label for="w-ig">${esc(t("instagram"))} ${opt}</label><input id="w-ig" dir="ltr" placeholder="@..." value="${esc(W.instagram)}"></div>
    <small class="hint">${esc(t("linksHint"))}</small>
    <div class="field"><label for="w-cliq">${esc(t("cliqAlias"))} ${opt}</label><input id="w-cliq" dir="ltr" value="${esc(W.cliq)}"><small class="hint">${esc(t("cliqWalletSeller"))}</small></div>`;
  $("onboard").innerHTML = `<section class="setup card">
    <div class="wz-h"><span class="eyebrow">${esc(t("welcome"))}</span><h2>${esc(t("setupTitle"))}</h2><p class="muted">${esc(t("setupIntro"))}</p></div>
    <div class="wsteps">${[1,2,3].map(i => `<span class="dot ${i<=W.step?"on":""}"></span>`).join("")}<span class="stepl">${esc(t("step"))} ${W.step} ${esc(t("of"))} 3</span></div>
    <form id="wform" class="pform" novalidate>${body}
      ${W.err ? `<div class="err">${esc(W.err)}</div>` : ""}
      <div class="actions" style="border:0;padding:0">
        ${W.step > 1 ? `<button type="button" class="btn ghost" data-act="setup-prev">${esc(t("prev"))}</button>` : `<button type="button" class="btn ghost logout" data-act="logout">${esc(t("logout"))}</button>`}
        <span class="spacer"></span>
        <button type="submit" class="btn primary">${esc(W.step < 3 ? t("next") : t("start"))}</button></div>
    </form></section>`;
  const f = $("wform");
  f.addEventListener("input", e => { const m = {"w-name":"shop_name","w-wa":"whatsapp","w-fb":"facebook","w-ig":"instagram","w-cliq":"cliq"}[e.target.id]; if (m) W[m] = e.target.value; });
  f.addEventListener("submit", async e => {
    e.preventDefault(); W.err = "";
    if (W.step === 2 && !W.shop_name.trim()) { W.err = t("errShop"); renderSetup(); return; }
    if (W.step === 2 && String(W.whatsapp).replace(/\D/g, "").length < 8) { W.err = t("errWa"); renderSetup(); return; }
    if (W.step < 3) { W.step++; renderSetup(); const i = $("wform").querySelector("input"); if (i) i.focus(); return; }
    const p = {shop_name:W.shop_name.trim(), whatsapp:W.whatsapp.trim(), facebook:W.facebook.trim(), instagram:W.instagram.trim(), cliq:W.cliq.trim(), lang};
    const r = await sb.from("profiles").update(p).eq("id", S.user.id).select().single();
    if (r.error) { console.error(r.error); W.step = 2; W.err = r.error.code === "23505" ? t("waTaken") : t("err"); renderSetup(); return; }
    S.profile = r.data; toast(t("profileSaved")); W = null; S.view = "app"; S.tab = "home"; render();
  });
}

/* ------------------------------------------------------------------ commandes */
function bindSearch() {
  const q = $("q"); if (!q) return;
  q.addEventListener("input", () => { S.q = q.value; const pos = q.selectionStart; render(); const n = $("q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } });
}
function renderOrders() {
  if (S.oid) { const od = S.orders.find(x => x.id === S.oid); if (od) { renderOrderDetail(od); return; } S.oid = null; }
  const base = S.orders.filter(o => !S.custFilter || o.customer_id === S.custFilter);
  const chips = ["all","pending","shipping","delivered","refused"].map(s => { const n = s === "all" ? base.length : base.filter(o => o.status === s).length;
    return `<button class="chip ${s}" type="button" data-act="chip" data-s="${s}" aria-pressed="${S.status===s}">${esc(t(s))}<span class="cn num">${n}</span></button>`; }).join("");
  const cf = S.custFilter ? S.customers.find(c => c.id === S.custFilter) : null;
  $("toolbar").innerHTML = `<input class="search" id="q" type="search" placeholder="${esc(t("search"))}" value="${esc(S.q)}"><button type="button" class="btn" data-act="cr-open" title="${esc(t("crTitle"))}">📦 ${esc(t("crBtn"))}</button><div class="chiprow">${chips}</div>` +
    (cf ? `<span class="chip" aria-pressed="true">${esc(t("filtered"))} : ${esc(cf.name)}</span><button class="linkbtn" data-act="clear-cust">${esc(t("clear"))}</button>` : "");
  bindSearch();
  const q = S.q.trim().toLowerCase(), rank = {pending:0, shipping:1, delivered:2, refused:3};
  const list = S.orders.filter(o => (S.status === "all" || o.status === S.status) && (!S.custFilter || o.customer_id === S.custFilter) &&
      (!q || [o.customer_name, o.phone, o.area, "#" + o.no, ...(o.items || []).map(i => i.name)].join(" ").toLowerCase().includes(q)))
    .sort((a, b) => (rank[a.status] - rank[b.status]) || String(a.due_date || "9").localeCompare(String(b.due_date || "9")) || String(b.created_at).localeCompare(String(a.created_at)));
  if (!list.length) { const P0 = S.profile || {}; $("list").innerHTML = S.orders.length ? emptyBox("search", t("eNoMatchT"), t("eNoMatchX"), (S.q || S.status !== "all") ? `<button type="button" class="btn" data-act="o-clear">${esc(t("eClear"))}</button>` : "")
    : emptyBox("orders", t("eOrdersT"), t("eOrdersX"), `<button type="button" class="btn primary" data-act="new-order">${ico("plus", 18)}${esc(t("eNewOrder"))}</button>${P0.slug ? `<button type="button" class="btn" data-act="copy" data-v="${esc(shopUrl(P0.slug))}">${ico("link", 17)}${esc(t("eShareLink"))}</button>` : ""}`); return; }
  $("list").innerHTML = `<div class="olist">${list.map(orderRow).join("")}</div>`;
}
/* ------------------------------------------------------------------ icônes */
const IC = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  orders:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  products:'<path d="M5.5 7.5h13l-1 12.5h-11z"/><path d="M9 7.5a3 3 0 0 1 6 0"/>',
  stock:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  more:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
  dash:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
  customers:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6 6 0 0 1 3.5 5.8"/>',
  drivers:'<path d="M2.5 6h11v10h-11z"/><path d="M13.5 9.5h4l3 3V16h-7"/><circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/>',
  space:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
  admin:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  back:'<path d="M15 18l-6-6 6-6"/>', chev:'<path d="M9 18l6-6-6-6"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  wa:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7a8.5 8.5 0 1 1 15.9-4.3z"/>',
  receipt:'<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11.5h6M9 15.5h3"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  dots:'<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/>',
  cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', pin:'<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  check:'<path d="M5 12.5 10 17l9-10"/>', truck2:'<path d="M2.5 6h11v10h-11z"/><path d="M13.5 9.5h4l3 3V16h-7"/><circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>', globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  wifi:'<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.4-1.7M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 11 5"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
  reviews:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.9"/><circle cx="12" cy="17.2" r=".9" fill="currentColor"/>',
  expenses:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>'
};
const emptyBox = (k, title, text, acts) => `<div class="empty2"><span class="eic">${ico(k, 34)}</span><b>${esc(title)}</b>${text ? `<p>${esc(text)}</p>` : ""}${acts ? `<div class="eacts">${acts}</div>` : ""}</div>`;
function skel(kind) {
  const row = `<div class="sk-row"><span class="sk sk-c"></span><span class="sk-l"><span class="sk w60"></span><span class="sk w40"></span></span><span class="sk w15"></span></div>`;
  if (kind === "app") return `<div class="sk-app" aria-busy="true" aria-label="${esc(t("loading"))}"><div class="sk-head"><span class="sk sk-c lg"></span><span class="sk-l"><span class="sk w40"></span><span class="sk w25"></span></span></div>
    <div class="sk-tiles"><span class="sk sk-tile"></span><span class="sk sk-tile"></span><span class="sk sk-tile"></span></div>${row.repeat(5)}</div>`;
  if (kind === "grid") return `<div class="sk-app" aria-busy="true"><div class="sk-head"><span class="sk sk-c lg"></span><span class="sk-l"><span class="sk w40"></span><span class="sk w25"></span></span></div><div class="sk-grid">${'<div class="sk-card"><span class="sk sk-img"></span><span class="sk w60"></span><span class="sk w30"></span></div>'.repeat(4)}</div></div>`;
  return `<div class="sk-list" aria-busy="true" aria-label="${esc(t("loading"))}">${row.repeat(kind === "few" ? 3 : 6)}</div>`;
}
const ico = (k, s) => `<svg class="ic ic-${k}" width="${s || 22}" height="${s || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ""}</svg>`;

/* ------------------------------------------------------------------ navigation du bas */
const NAV = ["home", "orders", "products", "stock", "more"];
const navOf = tab => NAV.includes(tab) ? tab : "more";
function bottomNav() {
  const pend = S.orders.filter(o => o.status === "pending").length, cur = navOf(S.tab);
  return `<nav class="bnav" aria-label="${esc(t("navMenu"))}">${NAV.map(k => `<button type="button" data-act="tab" data-k="${k}" aria-current="${cur === k ? "page" : "false"}">
    <span class="bi">${ico(k, 23)}${k === "orders" && pend ? `<span class="bdg num">${pend > 99 ? "99+" : pend}</span>` : ""}</span><span class="bl">${esc(t(k === "home" ? "navHome" : k === "more" ? "navMore" : k))}</span></button>`).join("")}</nav>`;
}

/* ------------------------------------------------------------------ accueil */
function setupSteps() {
  const P = S.profile || {};
  return [["gsProduct", S.products.length > 0, "products"], ["gsLogo", !!P.logo_url, "space"],
          ["gsDelivery", (Array.isArray(P.delivery_options) && P.delivery_options.length > 0) || +P.delivery_fee > 0, "space"],
          ["gsOrder", S.orders.length > 0, "orders"]];
}
function renderHome() {
  $("toolbar").innerHTML = "";
  const P = S.profile || {}, today = isoDay(new Date());
  const dayOf = d => d ? isoDay(new Date(d)) : "";
  const delToday = S.orders.filter(o => o.status === "delivered" && dayOf(o.delivered_at) === today);
  const newToday = S.orders.filter(o => dayOf(o.created_at) === today);
  const m = nowMonth(), delMonth = S.orders.filter(o => o.status === "delivered" && o.delivered_at && monthOf(o.delivered_at) === m);
  const cnt = s => S.orders.filter(o => o.status === s).length;
  const todo = S.orders.filter(o => o.status === "pending" || o.status === "shipping")
    .sort((a, b) => (a.status === "pending" ? 0 : 1) - (b.status === "pending" ? 0 : 1) || String(a.due_date || "9").localeCompare(String(b.due_date || "9")) || String(b.created_at).localeCompare(String(a.created_at)));
  const alerts = (S.stock || []).filter(r => stLevel(r)).sort((a, b) => stAvail(a) - stAvail(b));
  const steps = setupSteps(), done = steps.filter(s => s[1]).length;
  const hour = new Date().getHours();
  const onVac = P.vacation_until && P.vacation_until >= today;
  $("list").innerHTML = `${onVac ? `<div class="banner warn">🌴 <span>${esc(t("vacOn"))} ${esc(t("vacUntil"))} <b>${esc(fmtDay(P.vacation_until))}</b> — ${esc(t("vacSellerNote"))}</span> <button type="button" class="btn sm" data-act="vac-off">${esc(t("vacStop"))}</button></div>` : ""}
    ${new Date().getDate() <= 7 && S.orders.length ? `<div class="banner ok rpban"><span>${esc(t("rpReady").replace("{m}", new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).toLocaleDateString(LOCALE[lang], {month:"long"})))}</span><button type="button" class="btn sm" data-act="rp-open">${esc(t("rpOpen"))}</button></div>` : ""}
    <section class="hello"><h2>${esc(t(hour < 12 ? "hMorning" : "hEvening"))} ${esc((P.shop_name || "").split(" ")[0])} 👋</h2>
      <small class="muted">${esc(new Date().toLocaleDateString(LOCALE[lang], {weekday:"long", day:"numeric", month:"long"}))}</small></section>
    <div class="htiles">
      <div class="htile main"><span class="l">${esc(t("hSalesToday"))}</span><span class="n num">${money(delToday.reduce((a, o) => a + orderTotal(o), 0))} <small>${esc(t("cur"))}</small></span>
        <small class="muted">${delToday.length} ${esc(t("hDelivered"))}</small></div>
      <div class="htile"><span class="l">${esc(t("hNewToday"))}</span><span class="n num">${newToday.length}</span><small class="muted">${esc(t("ordersN"))}</small></div>
      <div class="htile"><span class="l">${esc(t("hMonth"))}</span><span class="n num">${money(delMonth.reduce((a, o) => a + orderTotal(o), 0))} <small>${esc(t("cur"))}</small></span>
        <button type="button" class="linkbtn" data-act="tab" data-k="dash">${esc(t("hSeeDash"))}</button></div>
    </div>
    <section class="card"><h3 class="sec">${esc(t("hToDo"))}</h3>
      <div class="stats">${["pending", "shipping", "delivered"].map(s => `<button class="stat ${s}" type="button" data-act="stat" data-s="${s}"><span class="n num">${cnt(s)}</span><span class="l">${esc(t(s))}</span></button>`).join("")}</div>
      ${todo.length ? `<div class="olist">${todo.slice(0, 4).map(orderRow).join("")}</div>
        ${todo.length > 4 ? `<button type="button" class="btn ghost wide" data-act="stat" data-s="pending">${esc(t("hSeeAll"))} (${todo.length}) →</button>` : ""}`
        : `<div class="empty sm">${ico("check", 28)}<p>${esc(t(S.orders.length ? "hAllDone" : "hNoOrders"))}</p></div>`}
    </section>
    ${alerts.length ? `<section class="card halert"><h3 class="sec">${ico("alert", 20)} ${esc(t("hStock"))}</h3>
      <div class="alist">${alerts.slice(0, 4).map(r => `<div><span>${esc(prodName(r.product_id))}${varLbl(r) ? ` <small class="muted">${esc(varLbl(r))}</small>` : ""}</span><span class="pill ${stLevel(r) === "out" ? "rejected" : "pending"} num">${stAvail(r)}</span></div>`).join("")}</div>
      <button type="button" class="btn ghost wide" data-act="h-stock">${esc(t("hStockGo"))} →</button></section>` : ""}
    ${!S.staff && done < steps.length ? `<section class="card setup"><div class="setup-h"><h3 class="sec">${esc(t("hSetup"))}</h3><span class="num muted">${done}/${steps.length}</span></div>
      <div class="bar"><span style="width:${Math.round(done / steps.length * 100)}%"></span></div>
      <ol class="steps2">${steps.map(([k, ok, tab]) => `<li class="${ok ? "ok" : ""}"><span class="dot">${ok ? ico("check", 14) : ""}</span><span>${esc(t(k))}</span>${ok ? "" : `<button type="button" class="linkbtn" data-act="tab" data-k="${tab}">${esc(t("hGo"))} →</button>`}</li>`).join("")}</ol></section>` : ""}
    ${shopLinkBox()}`;
}

/* ------------------------------------------------------------------ menu « Plus » */
function renderMore() {
  $("toolbar").innerHTML = "";
  const isAdmin = S.profile && S.profile.role === "admin";
  const row = (k, lbl, sub, extra) => `<button type="button" class="mrow" data-act="tab" data-k="${k}"><span class="mi">${ico(k, 22)}</span><span class="mt"><b>${esc(t(lbl))}</b>${sub ? `<small class="muted">${esc(sub)}</small>` : ""}</span>${extra || ""}<span class="chev">${ico("chev", 18)}</span></button>`;
  $("list").innerHTML = `<section class="card mlist">
      ${row("dash", "dash", t("mDash"))}
      ${row("customers", "customers", S.customers.length + " " + t("mCust"))}
      ${row("drivers", "drivers", S.drivers.length + " " + t("mDrv"))}
      ${S.staff ? "" : row("expenses", "exTab", t("mExp"))}
      ${row("reviews", "rvTab", t("mRev"))}
      ${row("space", "space", t("mSpace"))}
      ${isAdmin ? row("admin", "adminTab", t("mAdmin")) : ""}
      ${row("help", "hpTab", t("mHelp"))}
    </section>
    <section class="card mlist">
      <div class="mrow static"><span class="mi">${ico("globe", 22)}</span><span class="mt"><b>${esc(t("langLbl"))}</b></span>${langSwitch()}</div>
      <button type="button" class="mrow danger" data-act="logout"><span class="mi">${ico("logout", 22)}</span><span class="mt"><b>${esc(t("logout"))}</b><small class="muted" dir="ltr">${esc(S.user ? S.user.email : "")}</small></span></button>
    </section>`;
}

/* ------------------------------------------------------------------ commandes : ligne compacte */
function itemsSummary(o) {
  const it = o.items || [], n = it.reduce((a, i) => a + (+i.qty || 0), 0);
  const first = it.slice(0, 2).map(i => `${baseName(i.name)}${+i.qty > 1 ? " ×" + i.qty : ""}`).join("، ");
  return first + (it.length > 2 ? ` +${it.length - 2}` : "") + (n > 1 && it.length === 1 ? "" : "");
}
// commande « à confirmer » : en ligne, nouvelle cliente, paiement à la livraison, pas encore confirmée
// mobile jordanien (07 7/8/9 + 7 chiffres, ou +962 / 00962), ou numéro étranger commençant par + / 00
function phoneOk(v) { const x = String(v || "").replace(/[\s().-]/g, "");
  if (/^(\+|00)962/.test(x)) return /^(\+|00)9627[789]\d{7}$/.test(x);
  if (/^(\+|00)/.test(x)) return /^(\+|00)\d{8,15}$/.test(x);
  return /^07[789]\d{7}$/.test(x); }
function needsConfirm(o) {
  if (!o || o.source !== "shop" || o.confirmed_at || o.status !== "pending" || o.payment !== "cod" || (S.profile && S.profile.confirm_new === false)) return false;
  return !S.orders.some(x => x.id !== o.id && x.status === "delivered" && ((o.customer_id && x.customer_id === o.customer_id) || (x.phone && x.phone === o.phone)));
}
function cfText(o) { const P = S.profile || {}; return t("cfMsg").replace("{n}", (o.customer_name || "").trim().split(" ")[0]).replace("{no}", o.no).replace("{s}", P.shop_name || "").replace("{t}", money(orderTotal(o))); }
function orderRow(o) {
  const nx = NEXT[o.status];
  return `<article class="orow ${o.status}" data-act="open-order" data-id="${o.id}" tabindex="0" role="button">
    <div class="oa">${esc((o.customer_name || "?").trim().charAt(0))}</div>
    <div class="ol"><div class="l1"><b>${esc(o.customer_name)}</b><span class="ono num">#${esc(o.no)}</span>${o.source === "shop" ? `<span class="tag online">${esc(t("online"))}</span>` : ""}${isNewO(o) ? `<span class="tag newo">${esc(t("newTag"))}</span>` : ""}${o.gift ? `<span class="tag gift" title="${esc(t("giftTitle"))}">🎁</span>` : ""}${o.loyalty ? `<span class="tag gift" title="${esc(t("loyReward"))}">💝</span>` : ""}${needsConfirm(o) ? `<span class="tag cf">⚠️ ${esc(t("cfTag"))}</span>` : ""}</div>
      <div class="l2">${esc(itemsSummary(o))}</div>
      <div class="l3">${o.area ? `<span>${ico("pin", 13)} ${esc(o.area)}</span>` : ""}${o.due_date && o.status !== "delivered" && o.status !== "refused" ? `<span>${ico("cal", 13)} ${esc(fmtDue(o.due_date))}${o.time_slot ? ` · <span dir="ltr">${esc(o.time_slot)}</span>` : ""}</span>` : ""}${o.paid ? `<span class="paid">${ico("check", 13)} ${esc(t("payPaid"))}</span>` : ""}</div></div>
    <div class="or"><b class="num">${money(orderTotal(o))}</b><span class="orb"><span class="pill ${o.status}">${esc(t(o.status))}</span>
      ${nx ? `<button type="button" class="qa" data-act="advance" data-id="${o.id}" title="${esc(t(nx === "shipping" ? "toShipping" : "toDelivered"))}">${ico(nx === "shipping" ? "truck2" : "check", 18)}</button>` : ""}</span></div>
  </article>`;
}

/* ------------------------------------------------------------------ commandes : page détail */
function renderOrderDetail(o) {
  const nx = NEXT[o.status], pv = PREV[o.status], wa = waNumber(o.phone);
  const drv = o.driver_id ? S.drivers.find(d => d.id === o.driver_id) : null;
  $("toolbar").innerHTML = `<button type="button" class="btn ghost backbtn" data-act="o-back">${ico("back", 20)} ${esc(t("oBack"))}</button>
    <span class="spacer"></span><div class="omenu-wrap"><button type="button" class="btn ghost icon" data-act="o-menu" aria-haspopup="true" aria-expanded="${!!S.omenu}" title="${esc(t("oMore"))}">${ico("dots", 22)}</button>
    ${S.omenu ? `<div class="omenu" role="menu">
      ${o.status !== "refused" ? `<button type="button" data-act="toggle-paid" data-id="${o.id}">${ico("cash", 18)} ${esc(t(o.paid ? "markUnpaid" : "markPaid"))}</button>` : ""}
      ${pv && o.status !== "refused" ? `<button type="button" data-act="back" data-id="${o.id}">${ico("undo", 18)} ${esc(t("back"))}</button>` : ""}
      ${o.track_token ? `<button type="button" data-act="copy-track" data-v="${esc(trackUrl(o.track_token))}">${ico("link", 18)} ${esc(t("trkCopy"))}</button>` : ""}
      <button type="button" data-act="receipt" data-id="${o.id}">${ico("receipt", 18)} ${esc(t("rcBtn").replace(/^[^\p{L}]+/u, ""))}</button>
      <button type="button" class="danger" data-act="del" data-id="${o.id}">${ico("trash", 18)} ${esc(t("del"))}</button></div>` : ""}</div>`;
  const when = d => d ? new Date(d).toLocaleString(LOCALE[lang], {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}) : "";
  const refused = o.status === "refused", cur = {pending:0, shipping:1, delivered:2, refused:2}[o.status] ?? 0;
  const steps = [["trkS1", o.created_at], ["trkS2", o.shipped_at], [refused ? "trkS3r" : "trkS3", refused ? (o.driver_done_at || o.updated_at) : o.delivered_at]];
  const primary = S.assign === o.id
    ? `<div class="assign"><label class="lbl" for="as-${o.id}">${esc(t("chooseDriver"))}</label>
        <select id="as-${o.id}" class="catpick"><option value="">${esc(t("noDriver"))}</option>${S.drivers.filter(d => d.active).map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join("")}</select>
        <div class="row2"><button class="btn primary" data-act="ship-confirm" data-id="${o.id}">${esc(t("confirmShip"))}</button><button class="btn ghost" data-act="ship-cancel">${esc(t("cancel"))}</button></div></div>`
    : S.confirmDel === o.id
    ? `<div class="confirm big">${esc(t("confirmDel"))} <div class="row2"><button class="btn danger" data-act="del-yes" data-id="${o.id}">${esc(t("yes"))}</button><button class="btn ghost" data-act="del-no">${esc(t("no"))}</button></div></div>`
    : nx ? `<button class="btn primary big" data-act="advance" data-id="${o.id}">${ico(nx === "shipping" ? "truck2" : "check", 20)} ${esc(t(nx === "shipping" ? "toShipping" : "toDelivered"))}</button>`
    : refused ? `<button class="btn primary big" data-act="back" data-id="${o.id}">${ico("undo", 20)} ${esc(t("toPending"))}</button>` : "";
  $("list").innerHTML = `<article class="odetail">
    <section class="card ohead"><div class="card-h"><div class="who"><span class="ono num">#${esc(o.no)}${o.source === "shop" ? `<span class="tag online">${esc(t("online"))}</span>` : ""}</span>
        <strong class="big">${money(orderTotal(o))} <small>${esc(t("cur"))}</small></strong><small class="muted">${esc(when(o.created_at))}</small></div>
      <span class="pill ${o.status}">${esc(t(o.status))}</span></div>
      <ol class="steps sm">${steps.map(([l, d], i) => `<li class="${i < cur || (i === cur && o.status === "delivered") ? "done" : i === cur ? (refused ? "bad" : "now") : ""}">
        <span class="dot">${i < cur || (o.status === "delivered" && i === cur) ? "✓" : refused && i === cur ? "✕" : i + 1}</span><span class="st"><b>${esc(t(l))}</b>${d && i <= cur ? `<small class="num">${esc(when(d))}</small>` : ""}</span></li>`).join("")}</ol>
      ${needsConfirm(o) ? `<div class="cfbox"><span>⚠️ ${esc(t("cfBanner"))}</span><div class="row2">
          ${waNumber(o.phone) ? `<a class="btn wa" href="https://wa.me/${waNumber(o.phone)}?text=${encodeURIComponent(cfText(o))}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("cfAsk"))}</a>` : ""}
          <button type="button" class="btn primary" data-act="cf-ok" data-id="${o.id}">✓ ${esc(t("cfOk"))}</button></div></div>`
        : o.confirmed_at ? `<div class="meta ok">✓ ${esc(t("cfDone"))} · <span class="num">${esc(fmtShort(o.confirmed_at))}</span></div>` : ""}
      ${refused && o.refuse_reason ? `<div class="meta err">${esc(t("reason"))} : ${esc(o.refuse_reason)}</div>` : ""}
      <div class="oprimary">${primary}</div></section>

    <section class="card"><h3 class="sec">${esc(t("oCustomer"))}</h3>
      <div class="ocust"><div class="oa lg">${esc((o.customer_name || "?").trim().charAt(0))}</div><div><b>${esc(o.customer_name)}</b><div class="num muted" dir="ltr" style="text-align:start">${esc(o.phone)}</div></div></div>
      ${o.area || o.address ? `<div class="oline">${ico("pin", 18)}<span>${esc([o.area, o.address].filter(Boolean).join(" — "))}</span></div>` : ""}
      <div class="obtns">${o.phone ? `<a class="btn" href="tel:${esc(String(o.phone).replace(/[^0-9+]/g, ""))}">${ico("phone", 18)} ${esc(t("oCall"))}</a>` : ""}
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent(waText(o))}" target="_blank" rel="noopener">${ico("wa", 18)} ${esc(t("wa"))}</a>` : ""}</div>
      ${o.status === "delivered" && wa && o.track_token ? `<button type="button" class="btn wide rvask" data-act="rv-ask" data-id="${o.id}">⭐ ${esc(t("rvAskBtn"))}</button>` : ""}</section>

    ${o.gift ? `<section class="card giftcard"><h3 class="sec">🎁 ${esc(t("giftTitle"))}</h3>
      ${o.gift.to || o.gift.phone ? `<div class="kv"><span>${esc(t("giftFor"))}</span><b>${esc(o.gift.to || "")} ${o.gift.phone ? `<a href="tel:${esc(o.gift.phone)}" dir="ltr" class="num">${esc(o.gift.phone)}</a>` : ""}</b></div>` : ""}
      ${o.gift.msg ? `<blockquote class="giftmsg">${esc(o.gift.msg)}</blockquote>` : ""}
      ${o.gift.hide ? `<span class="pill pending">🚫💲 ${esc(t("giftNoPrice"))}</span>` : ""}
      <button type="button" class="btn wide" data-act="gift-print" data-id="${o.id}">🖨 ${esc(t("giftPrint"))}</button></section>` : ""}
    <section class="card"><h3 class="sec">${esc(t("oItems"))}</h3>
      <div class="items">${(o.items || []).map(i => `<div><span>${esc(i.name)} × <span class="num">${esc(i.qty)}</span></span><span class="num">${money((+i.qty || 0) * (+i.price || 0))}</span></div>`).join("")}
        <div class="sub"><span>${esc(t("rcSub"))}</span><span class="num">${money(itemsTotal(o.items))}</span></div>
        ${+o.delivery_fee ? `<div><span>${esc(t("delivery"))}${o.delivery_method ? " · " + esc(o.delivery_method) : ""}</span><span class="num">${money(o.delivery_fee)}</span></div>` : ""}
        ${+o.discount ? `<div class="disc"><span>${o.loyalty ? "💝 " + esc(t("loyReward")) : esc(t("pubDiscount"))}${o.promo_code ? ` (${esc(o.promo_code)})` : ""}</span><span class="num">−${money(o.discount)}</span></div>` : ""}
        <div class="tot"><span>${esc(t("total"))}</span><b class="num">${money(orderTotal(o))} ${esc(t("cur"))}</b></div></div></section>

    <section class="card"><h3 class="sec">${esc(t("oPayDel"))}</h3>
      <div class="kv"><span>${esc(t("payment"))}</span><span><b>${esc(t(o.payment || "cod"))}</b> ${payBadge(o)}</span></div>
      ${o.payment_proof ? `<div class="kv"><span>${esc(t("proofLbl"))}</span><button type="button" class="linkbtn proof" data-act="proof" data-v="${esc(o.payment_proof)}">${esc(t("proofView"))}</button></div>` : ""}
      ${o.status === "delivered" && o.cash_collected != null ? `<div class="kv"><span>${esc(t("collected"))}</span><b class="num">${money(o.cash_collected)} ${esc(t("cur"))}</b></div>` : ""}
      ${o.due_date ? `<div class="kv"><span>${esc(t("due"))}</span><b>${esc(fmtDue(o.due_date))}${o.time_slot ? ` · <span dir="ltr">${esc(o.time_slot)}</span>` : ""}</b></div>` : ""}
      ${o.delivery_method ? `<div class="kv"><span>${esc(t("deliveryMode"))}</span><b>${esc(o.delivery_method)}</b></div>` : ""}
      <div class="kv"><span>${esc(t("driver"))}</span><span>${drv ? `<b>${esc(drv.name)}</b>` : `<span class="muted">${esc(t("noDriver"))}</span>`}
        ${o.status === "shipping" && drv && waNumber(drv.phone) ? ` <a class="btn sm wa" href="https://wa.me/${waNumber(drv.phone)}?text=${encodeURIComponent(driverMsg(o, drv))}" target="_blank" rel="noopener">${ico("wa", 15)}${esc(t("sendDriver"))}</a>` : ""}</span></div>
      ${o.note ? `<div class="kv note"><span>${esc(t("note"))}</span><span>${esc(o.note)}</span></div>` : ""}
      ${o.status !== "refused" ? shipCard(o) : ""}</section>
  </article>`;
}

/* ------------------------------------------------------------------ clients */
function renderCustomers() {
  $("toolbar").innerHTML = `<input class="search" id="q" type="search" placeholder="${esc(t("search"))}" value="${esc(S.q)}"><button class="btn" data-act="bc-open">📣 ${esc(t("bcTitle"))}</button><button class="btn" data-act="new-cust">${ico("plus", 18)}${esc(t("newCustomer"))}</button>`;
  bindSearch();
  const q = S.q.trim().toLowerCase(), st = {};
  S.orders.forEach(o => { if (!o.customer_id) return; const s = st[o.customer_id] || (st[o.customer_id] = {n:0, sum:0, last:""}); s.n++; s.sum += orderTotal(o); if (o.created_at > s.last) s.last = o.created_at; });
  const list = S.customers.filter(c => !q || [c.name, c.phone, c.area].join(" ").toLowerCase().includes(q))
    .sort((a, b) => String((st[b.id] || {}).last || "").localeCompare(String((st[a.id] || {}).last || "")) || String(a.name).localeCompare(String(b.name)));
  if (!list.length) { $("list").innerHTML = S.customers.length ? emptyBox("search", t("eNoMatchT"), t("eNoMatchX")) : emptyBox("customers", t("eCustT"), t("noCustomers"), `<button type="button" class="btn primary" data-act="new-cust">${ico("plus", 18)}${esc(t("newCustomer"))}</button>`); return; }
  $("list").innerHTML = list.map(c => {
    const s = st[c.id] || {n:0, sum:0, last:""}, wa = waNumber(c.phone);
    return `<article class="card">
      <div class="card-h"><div class="who"><strong>${esc(c.name)}</strong><small class="num" dir="ltr" style="text-align:start">${esc(c.phone)}</small></div>
        ${c.area ? `<span class="chip">${esc(c.area)}</span>` : ""}</div>
      <div class="cust-stats"><span><b class="num">${s.n}</b> ${esc(t("ordersN"))}</span><span>${esc(t("spent"))} : <b class="num">${money(s.sum)} ${esc(t("cur"))}</b></span>
        ${s.last ? `<span>${esc(t("last"))} : <b>${esc(fmtShort(s.last))}</b></span>` : ""}</div>
      ${c.note ? `<div class="meta">${esc(c.note)}</div>` : ""}
      <div class="actions"><button class="btn" data-act="cust-orders" data-id="${c.id}">${esc(t("viewOrders"))}</button>
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}" target="_blank" rel="noopener">${ico("wa", 17)}WhatsApp</a>` : ""}
        <span class="spacer"></span><button class="btn ghost" data-act="edit-cust" data-id="${c.id}">${esc(t("edit"))}</button></div></article>`;
  }).join("");
}

/* ------------------------------------------------------------------ mon espace */
const isoDay = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return isoDay(d); };
const fmtDay = iso => iso ? new Date(iso + "T12:00:00").toLocaleDateString(LOCALE[lang], {day:"numeric", month:"long", year:"numeric"}) : "";
function subState(P) {
  if (!P) return "active";
  if (P.active === false) return "suspended";
  if (P.approved === false) return "pending";
  const today = isoDay(new Date()), end = P.paid_until || today, grace = +(S.settings.grace_days ?? 3);
  if (end >= today) return S.payments.some(p => p.status === "confirmed") ? "active" : "trial";
  return addDays(end, grace) >= today ? "grace" : "late";
}
function subBanner() {
  const P = S.profile; if (!P || P.role === "admin") return "";
  const st = subState(P), today = isoDay(new Date());
  const btn = `<button type="button" class="btn primary" data-act="tab" data-k="space">${esc(t("payNow"))}</button>`;
  if (st === "pending") return `<div class="banner">${esc(t("bannerPending"))}</div>`;
  if (st === "suspended") return `<div class="banner bad">${esc(t("bannerSuspended"))}</div>`;
  if (st === "late") return `<div class="banner bad"><span>${esc(t("bannerLate"))}</span>${btn}</div>`;
  if (st === "grace") return `<div class="banner"><span>${esc(t("bannerGrace"))}</span>${btn}</div>`;
  if (P.paid_until && P.paid_until <= addDays(today, 5)) return `<div class="banner"><span>${esc(t("bannerSoon"))} <b>${esc(fmtDay(P.paid_until))}</b>. ${esc(t("bannerSoon2"))}</span>${btn}</div>`;
  return "";
}
function commissionFor(m) {
  const del = S.orders.filter(o => o.status === "delivered" && o.delivered_at && monthOf(o.delivered_at) === m);
  const sales = del.reduce((x, o) => x + orderTotal(o), 0);
  const rate = +S.settings.rate || 0;
  const due = Math.round(sales * rate / 100 * 1000) / 1000;
  const mp = S.payments.filter(p => p.month === m && p.status !== "rejected");
  const paid = mp.reduce((x, p) => x + (+p.amount || 0), 0);
  return {n:del.length, sales, due, paid, rate, rest:Math.max(0, Math.round((due - paid) * 1000) / 1000)};
}
const payBadge = o => o.paid ? `<span class="pill delivered">${esc(o.payment === "card" ? "💳 " + t("cardPaid") : o.status === "delivered" && +o.cash_collected > 0 ? t("collected") + " ✓" : t("payPaid"))}</span>`
  : `<span class="pill pending">${esc(o.payment === "card" ? "💳 " + t("cardWait") : t(o.payment === "cliq" ? "payCliqWait" : "payCod"))}</span>`;
const payKey = p => p.status === "confirmed" ? "stConfirmed" : p.status === "rejected" ? "stRejected" : "stPending";
const payCls = p => p.status === "confirmed" ? "delivered" : p.status === "rejected" ? "rejected" : "pending";
function renderSpace() {
  $("toolbar").innerHTML = "";
  if (S.staff) { $("list").innerHTML = shopLinkBox() + `<div class="banner">${esc(t("tmStaffNote"))}</div>${notifCard()}${contactBox()}
    <section class="card adminlink"><div><strong>${esc(t("account"))}</strong><p class="muted" dir="ltr" style="text-align:start">${esc(S.user.email)}</p></div>
    <button type="button" class="btn danger" data-act="logout">${esc(t("logout"))}</button></section>`; return; }
  const P = S.profile, A = S.settings, c = commissionFor(S.month);
  $("list").innerHTML = shopLinkBox() + `
  <section class="card"><h3 class="sec">${esc(t("settings"))}</h3>
    <div class="logo-pick">${avatar(P, 64)}<div><b>${esc(t("logoLbl"))}</b><label class="btn" for="p-logo">${esc(t("logoPick"))} 📷</label><input type="file" id="p-logo" accept="image/*" hidden></div></div>
    <form id="pform" class="pform" novalidate>
      <div class="field"><label for="p-name">${esc(t("shopName"))}</label><input id="p-name" value="${esc(P.shop_name)}"></div>
      <div class="grid2">
        <div class="field"><label for="p-fb">${esc(t("facebook"))}</label><input id="p-fb" dir="ltr" placeholder="facebook.com/..." value="${esc(P.facebook)}"></div>
        <div class="field"><label for="p-ig">${esc(t("instagram"))}</label><input id="p-ig" dir="ltr" placeholder="@..." value="${esc(P.instagram)}"></div></div>
      <div class="field"><label for="p-tt">${esc(t("tiktok"))}</label><input id="p-tt" dir="ltr" placeholder="@..." maxlength="200" value="${esc(P.tiktok || "")}"></div>
      <small class="hint">${esc(t("linksHint"))}</small>
      <div class="grid2">
        <div class="field"><label for="p-wa">${esc(t("waNum"))}</label><input id="p-wa" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(P.whatsapp)}"></div>
        <div class="field"><label for="p-cliq">${esc(t("cliqAlias"))}</label><input id="p-cliq" dir="ltr" value="${esc(P.cliq)}"><small class="hint">${esc(t("cliqWalletSeller"))}</small></div></div>
      <div class="grid2">
        <div class="field"><label for="p-slug">${esc(t("slugLbl"))}</label><input id="p-slug" dir="ltr" value="${esc(P.slug || "")}" autocapitalize="none" spellcheck="false"><small class="hint">${esc(t("slugHint"))}</small></div>
        <div class="field"><label for="p-fee">${esc(t("defaultFee"))}</label><input id="p-fee" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(P.delivery_fee ?? 0)}"></div></div>
      <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="submit" class="btn primary">${esc(t("save"))}</button></div>
    </form></section>
  ${vitrineCard()}
  ${dispoCard()}
  ${pixelCard()}
  ${cardCard()}
  <section class="card"><h3 class="sec">🔄 ${esc(t("rpTitle"))}</h3><small class="hint">${esc(t("rpHint"))}</small>
    <textarea id="rp-txt" rows="3" maxlength="800" placeholder="${esc(t("rpPh"))}">${esc((S.profile || {}).return_policy || "")}</textarea>
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="rp-save">${esc(t("save"))}</button></div></section>
  ${dOptsCard()}
  ${rulesCard()}
  ${loyaltyCard()}
  <section class="card"><h3 class="sec">🛡️ ${esc(t("cfSec"))}</h3><small class="hint">${esc(t("cfHint"))}</small>
    <label class="check"><input type="checkbox" id="cf-on" ${P.confirm_new === false ? "" : "checked"}> ${esc(t("cfOn"))}</label></section>
  ${domainCard()}
  ${promoCard()}
  ${P.role === "admin" ? `<section class="card"><h3 class="sec">${esc(t("subSec"))}</h3><div><span class="pill delivered">${esc(t("adminFree"))}</span></div></section>` : `<section class="card" id="subsec">
    <div class="card-h"><h3 class="sec">${esc(t("subSec"))}</h3><span class="pill rate"><b class="num">${money(A.price ?? 0)}</b> ${esc(t("cur"))} ${esc(t("perMonth"))}</span></div>
    ${(() => { const st = subState(P); const m = {trial:["delivered", t("subTrial") + " " + fmtDay(P.paid_until)], active:["delivered", t("subActive") + " " + fmtDay(P.paid_until)],
        grace:["pending", t("subGrace") + " " + fmtDay(P.paid_until)], late:["rejected", t("subLate") + " " + fmtDay(P.paid_until)],
        pending:["pending", t("subPendingApproval")], suspended:["rejected", t("subSuspended")]}[st];
      return `<div><span class="pill ${m[0]}">${esc(m[1])}</span></div>`; })()}
    <div class="paybox">
      ${!A.cliq && !A.iban ? `<div class="muted">${esc(t("notConfigured"))}</div>` : ""}
      <div class="field" style="max-width:260px"><label for="p-months">${esc(t("duration"))}</label>
        <select id="p-months" class="catpick">${[1, 3, 6, 12].map(n => `<option value="${n}" ${S.subMonths === n ? "selected" : ""}>${n} ${esc(t("monthsN"))} · ${money((+A.price || 0) * n)} ${esc(t("cur"))}</option>`).join("")}</select></div>
      ${A.cliq ? `<span class="lbl">${esc(t("payHow"))}</span><div class="alias"><code dir="ltr">${esc(A.cliq)}</code><button type="button" class="btn" data-act="copy" data-v="${esc(A.cliq)}">${ico("link", 17)}${esc(t("copy"))}</button></div>` : ""}
      ${A.iban ? `<span class="lbl">${esc(t("payIban"))}</span><div class="bankline">${esc((A.bank || "").split(" · ")[lang === "ar" ? 1 : 0] || A.bank)}${A.holder ? ` · ${esc(A.holder)}` : ""}</div>
        <div class="alias"><code dir="ltr" class="iban">${esc(fmtIban(A.iban))}</code><button type="button" class="btn" data-act="copy" data-v="${esc(A.iban)}">${ico("link", 17)}${esc(t("copy"))}</button></div>` : ""}
      <span class="lbl">${esc(t("payRefLbl"))}</span><div class="alias"><code dir="ltr">${esc("DAFTAR-" + (P.slug || ""))}</code><button type="button" class="btn" data-act="copy" data-v="${esc("DAFTAR-" + (P.slug || ""))}">${esc(t("copy"))}</button></div>
      ${A.cliq || A.iban ? `<div class="field"><label for="p-ref">${esc(t("payRef"))}</label><input id="p-ref" dir="ltr"></div>
      <button type="button" class="btn primary" data-act="paid" style="align-self:flex-start">${esc(t("iPaid"))} · ${money((+A.price || 0) * (S.subMonths || 1))} ${esc(t("cur"))}</button>` : ""}
    </div>
    <h4 class="sub">${esc(t("history"))}</h4>
    ${S.payments.length ? `<div class="ledger num">${S.payments.map(p => `<div><span>${esc(fmtShort(p.created_at))} · ${esc(p.months || 1)} ${esc(t("monthsN"))}${p.ref ? ` · <span dir="ltr">${esc(p.ref)}</span>` : ""}</span><span class="pill ${payCls(p)}">${esc(t(payKey(p)))}</span><b>${money(p.amount)} ${esc(t("cur"))}</b></div>`).join("")}</div>` : `<div class="muted">${esc(t("noPayments"))}</div>`}
  </section>`}
  ${teamCard()}
  ${notifCard()}
  ${contactBox()}
  <section class="card adminlink"><div><strong>${esc(t("account"))}</strong><p class="muted" dir="ltr" style="text-align:start">${esc(S.user.email)}</p></div>
    <button type="button" class="btn danger" data-act="logout">${esc(t("logout"))}</button></section>`;
  if ($("p-logo")) $("p-logo").addEventListener("change", async e => { const file = e.target.files && e.target.files[0]; if (!file) return;
    try { const blob = await compressImage(file, 400, 0.85); const path = S.shopId + "/logo-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ".jpg";
      const up = await sb.storage.from("product-images").upload(path, blob, {contentType:"image/jpeg", upsert:false, cacheControl:"31536000"}); if (up.error) throw up.error;
      const url = sb.storage.from("product-images").getPublicUrl(path).data.publicUrl;
      S.profile = must(await sb.from("profiles").update({logo_url:url}).eq("id", S.user.id).select().single()); render(); toast(t("logoSaved")); }
    catch (err) { console.error(err); toast(t("photoErr") + " [" + (err.message || err) + "]"); } });
  bindVitrine();
  if ($("p-months")) $("p-months").addEventListener("change", e => { S.subMonths = +e.target.value || 1; render(); });
  $("pform").addEventListener("submit", async e => {
    e.preventDefault();
    const p = {shop_name:$("p-name").value.trim(), facebook:$("p-fb").value.trim(), instagram:$("p-ig").value.trim(), tiktok:$("p-tt").value.trim().slice(0, 200), whatsapp:$("p-wa").value.trim(), cliq:$("p-cliq").value.trim(),
               slug:$("p-slug").value.trim().toLowerCase(), delivery_fee:Math.max(0, +$("p-fee").value || 0)};
    if (!p.shop_name) { toast(t("errShop")); return; }
    if (String(p.whatsapp).replace(/\D/g, "").length < 8) { toast(t("errWa")); return; }
    if (!/^[a-z0-9-]{3,40}$/.test(p.slug)) { toast(t("slugErr")); return; }
    const r = await sb.from("profiles").update(p).eq("id", S.user.id).select().single();
    if (r.error) { console.error(r.error); toast(r.error.code === "23505" ? (/whatsapp/.test(r.error.message) ? t("waTaken") : t("slugTaken")) : t("err")); return; }
    S.profile = r.data; render(); toast(t("profileSaved"));
  });
}

function teamCard() {
  const site = SITE;
  return `<section class="card" id="teamsec"><h3 class="sec">👥 ${esc(t("tmSec"))}</h3><small class="hint">${esc(t("tmHint"))}</small>
    ${(S.team || []).length ? `<div class="teamlist">${S.team.map(m => `<div class="tmrow"><span class="avatar ini" style="--s:34px">${esc(m.email.slice(0, 1).toUpperCase())}</span>
      <span class="tmmail"><b dir="ltr">${esc(m.email)}</b><small class="${m.user_id ? "ok" : "muted"}">${esc(t(m.user_id ? "tmJoined" : "tmWaiting"))}</small></span>
      ${m.user_id ? "" : `<a class="btn sm wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t("tmMsg") + " " + m.email + "\n" + site)}">${ico("wa", 15)}${esc(t("tmShare"))}</a>`}
      ${S.tmDel === m.id ? `<span class="confirm">${esc(t("tmRemoveQ"))} <button type="button" class="btn danger sm" data-act="tm-del-yes" data-id="${m.id}">${esc(t("yes"))}</button><button type="button" class="btn ghost sm" data-act="tm-del-no">${esc(t("no"))}</button></span>`
        : `<button type="button" class="btn ghost sm" data-act="tm-del" data-id="${m.id}">${esc(t("tmRemove"))}</button>`}</div>`).join("")}</div>` : `<p class="muted">${esc(t("tmNone"))}</p>`}
    <div class="inl"><input id="tm-email" type="email" dir="ltr" placeholder="${esc(t("tmEmail"))}" autocomplete="off"><button type="button" class="btn primary" data-act="tm-add">${esc(t("tmAdd"))}</button></div></section>`;
}
function promoCard() {
  const P = S.profile, F = S.prf;
  const kindLbl = k => t({percent:"kPercent", amount:"kAmount", free_delivery:"kFree"}[k]);
  const desc = p => p.kind === "percent" ? `−${+p.value}%` : p.kind === "amount" ? `−${money(p.value)} ${t("cur")}` : t("kFree");
  return `<section class="card" id="promosec"><h3 class="sec">${esc(t("prSec"))}</h3>
    <div class="field"><label for="pf-free">${esc(t("prFree"))}</label><div class="inl"><input id="pf-free" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(P.free_delivery_min ?? "")}" placeholder="—"><button type="button" class="btn" data-act="pf-free-save">${esc(t("save"))}</button></div><small class="hint">${esc(t("prFreeHint"))}</small></div>
    ${(S.promos || []).length ? `<div class="promolist">${S.promos.map(p => `<div class="promo ${p.active ? "" : "off"}"><code dir="ltr">${esc(p.code)}</code>
      <span class="pdesc"><b>${esc(desc(p))}</b>${+p.min_total ? ` · ${esc(t("prMin"))} ${money(p.min_total)}` : ""}${p.ends_on ? ` · ${esc(t("prEnds"))} ${esc(fmtDay(p.ends_on))}` : ""}
        <small class="muted"> · ${p.used_count} ${esc(t("prUsed"))}${p.max_uses ? " / " + p.max_uses : ""}</small></span>
      <button type="button" class="btn sm ${p.active ? "" : "primary"}" data-act="promo-toggle" data-id="${p.id}">${esc(t(p.active ? "prOff" : "prOn"))}</button>
      <button type="button" class="btn ghost sm" data-act="promo-del" data-id="${p.id}" aria-label="×">×</button></div>`).join("")}</div>` : `<p class="muted">${esc(t("prNone"))}</p>`}
    ${F ? `<div class="promoform">
      <div class="grid2"><div class="field"><label for="pf-code">${esc(t("prCode"))}</label><input id="pf-code" dir="ltr" value="${esc(F.code)}" placeholder="RAMADAN10" maxlength="20" autocapitalize="characters" style="text-transform:uppercase"></div>
        <div class="field"><label for="pf-kind">${esc(t("prKind"))}</label><select id="pf-kind">${["percent", "amount", "free_delivery"].map(k => `<option value="${k}" ${F.kind === k ? "selected" : ""}>${esc(kindLbl(k))}</option>`).join("")}</select></div></div>
      <div class="grid2">${F.kind !== "free_delivery" ? `<div class="field"><label for="pf-val">${esc(t("prValue"))} ${F.kind === "percent" ? "(%)" : "(" + esc(t("cur")) + ")"}</label><input id="pf-val" type="number" min="0" step="${F.kind === "percent" ? 1 : 0.5}" class="num" value="${esc(F.value)}"></div>` : ""}
        <div class="field"><label for="pf-min">${esc(t("prMin"))}</label><input id="pf-min" type="number" min="0" step="0.5" class="num" value="${esc(F.min)}" placeholder="0"></div></div>
      <div class="grid2"><div class="field"><label for="pf-end">${esc(t("prEnds"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pf-end" type="date" value="${esc(F.ends)}"></div>
        <div class="field"><label for="pf-max">${esc(t("prMax"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pf-max" type="number" min="1" step="1" class="num" value="${esc(F.max)}" placeholder="${esc(t("prUnlimited"))}"></div></div>
      ${F.err ? `<div class="err">${esc(F.err)}</div>` : ""}
      <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn ghost" data-act="promo-cancel">${esc(t("cancel"))}</button><button type="button" class="btn primary" data-act="promo-save">${esc(t("save"))}</button></div></div>`
    : `<div class="actions" style="border:0;padding:0"><button type="button" class="btn" data-act="promo-new">${esc(t("prNew"))}</button></div>`}</section>`;
}
document.addEventListener("input", e => { if (!S.prf || !e.target.id) return; const m = {"pf-code":"code","pf-val":"value","pf-min":"min","pf-end":"ends","pf-max":"max"}[e.target.id]; if (m) S.prf[m] = e.target.value; });
document.addEventListener("change", e => { if (S.prf && e.target.id === "pf-kind") { S.prf.kind = e.target.value; render(); } });

// --- nom de domaine personnel
function domainCard() {
  const P = S.profile || {};
  const sup = CFG.SUPPORT_EMAIL || "", body = `${t("dmMail")}: ${P.custom_domain || ""}\n${P.shop_name || ""} (${P.slug || ""})\n${S.user ? S.user.email : ""}`;
  return `<section class="card" id="dmsec"><h3 class="sec">🌐 ${esc(t("dmSec"))}</h3><small class="hint">${esc(t("dmHint"))}</small>
    <div class="field"><label for="dm-v">${esc(t("dmLbl"))}</label><div class="inl"><input id="dm-v" dir="ltr" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="rana-sweets.com" value="${esc(P.custom_domain || "")}">
      <button type="button" class="btn" data-act="dm-save">${esc(t("save"))}</button></div></div>
    <small class="hint">${esc(t("dmSteps"))}</small>
    ${P.custom_domain ? `<div class="actions" style="border:0;padding:0"><a class="btn" href="https://${esc(P.custom_domain)}" target="_blank" rel="noopener">${esc(P.custom_domain)} ↗</a><span class="spacer"></span>
      ${CFG.SUPPORT_WHATSAPP ? `<a class="btn wa" href="https://wa.me/${esc(waNumber(CFG.SUPPORT_WHATSAPP))}?text=${encodeURIComponent(body)}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("dmSend"))}</a>` : ""}
      ${sup ? `<a class="btn" href="mailto:${esc(sup)}?subject=${encodeURIComponent(t("dmMail") + " — " + P.custom_domain)}&body=${encodeURIComponent(body)}">✉️ ${esc(t("dmSend"))}</a>` : ""}</div>` : ""}</section>`;
}
// --- carte de fidélité
function loyaltyCard() {
  const L = (S.profile || {}).loyalty || null, on = S.loyOn != null ? S.loyOn : !!L, kind = S.loyKind || (L && L.kind) || "percent";
  return `<section class="card" id="loysec"><h3 class="sec">💝 ${esc(t("loySec"))}</h3><small class="hint">${esc(t("loyHint"))}</small>
    <label class="check"><input type="checkbox" id="ly-on" ${on ? "checked" : ""}> ${esc(t("loyOn"))}</label>
    ${on ? `<div class="grid2"><div class="field"><label for="ly-n">${esc(t("loyN"))}</label><input id="ly-n" type="number" min="2" max="50" step="1" inputmode="numeric" class="num" value="${esc(L ? L.n : 5)}"></div>
      <div class="field"><label for="ly-kind">${esc(t("loyKind"))}</label><select id="ly-kind">${[["percent", "loyPct"], ["amount", "loyAmt"], ["free_delivery", "loyFree"]].map(([v, l]) => `<option value="${v}" ${kind === v ? "selected" : ""}>${esc(t(l))}</option>`).join("")}</select></div></div>
      ${kind !== "free_delivery" ? `<div class="field"><label for="ly-v">${esc(t("loyVal"))}</label><input id="ly-v" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(L && L.kind === kind ? L.value : kind === "percent" ? 10 : 2)}"></div>` : ""}` : ""}
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="ly-save">${esc(t("save"))}</button></div></section>`;
}
document.addEventListener("change", async e => { if (e.target.id !== "cf-on") return;
  const r = await sb.from("profiles").update({confirm_new:e.target.checked}).eq("id", S.user.id).select().single();
  if (r.error) { toast(t("err") + " [" + r.error.message + "]"); return; } S.profile = r.data; toast(t("cfSaved")); });
document.addEventListener("change", e => { if (e.target.id === "ly-on") { S.loyOn = e.target.checked; render(); } else if (e.target.id === "ly-kind") { S.loyKind = e.target.value; render(); } });
// --- minimum de commande + livraison gratuite par zone
let FZ = null, FZMIN;
function rulesCard() {
  const P = S.profile || {};
  if (!FZ) FZ = (Array.isArray(P.free_zones) ? P.free_zones : []).map(z => { const i = String(z.a || "").indexOf(SEP); return {city:i > 0 ? z.a.slice(0, i) : z.a, area:i > 0 ? z.a.slice(i + SEP.length) : "", m:z.m ?? 0}; });
  const cityOpts = v => JO.map(c => `<option value="${esc(c.ar)}" ${v === c.ar ? "selected" : ""}>${esc(cityLbl(c))}</option>`).join("");
  const areaOpts = z => { const c = JO.find(x => x.ar === z.city); return `<option value="">${esc(t("fzAll"))}</option>` + (c ? c.areas.map(a => `<option ${z.area === a ? "selected" : ""}>${esc(a)}</option>`).join("") : ""); };
  return `<section class="card" id="rulessec"><h3 class="sec">📍 ${esc(t("rulesSec"))}</h3>
    <div class="field"><label for="ru-min">${esc(t("minLbl"))} (${esc(t("cur"))})</label><input id="ru-min" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(FZMIN !== undefined ? FZMIN : P.min_order ?? "")}" placeholder="—"><small class="hint">${esc(t("minHint"))}</small></div>
    <span class="lbl">${esc(t("fzLbl"))}</span><small class="hint">${esc(t("fzHint"))}</small>
    ${FZ.length ? `<div class="fzlist">${FZ.map((z, i) => `<div class="fzrow">
        <select data-fz="city" data-i="${i}" aria-label="${esc(t("city"))}"><option value="" disabled ${z.city ? "" : "selected"}>${esc(t("chooseCity"))}</option>${cityOpts(z.city)}</select>
        <select data-fz="area" data-i="${i}" aria-label="${esc(t("area"))}" ${z.city ? "" : "disabled"}>${areaOpts(z)}</select>
        <label class="fzm"><span>${esc(t("fzFrom"))}</span><input data-fz="m" data-i="${i}" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(z.m)}"></label>
        <button type="button" class="btn sm ghost" data-act="fz-del" data-i="${i}" aria-label="×">✕</button></div>`).join("")}</div>` : `<p class="muted">${esc(t("fzNone"))}</p>`}
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn" data-act="fz-add">＋ ${esc(t("fzAdd"))}</button><span class="spacer"></span><button type="button" class="btn primary" data-act="ru-save">${esc(t("save"))}</button></div></section>`;
}
document.addEventListener("input", e => { if (e.target.id === "ru-min") FZMIN = e.target.value; });
document.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.fz; if (!k || !FZ) return; const z = FZ[+e.target.dataset.i]; if (!z) return;
  if (k === "city") { z.city = e.target.value; z.area = ""; render(); } else if (k === "area") z.area = e.target.value; else z.m = e.target.value; });
function dispoCard() {
  const P = S.profile || {}, today = isoDay(new Date()), onVac = P.vacation_until && P.vacation_until >= today;
  return `<section class="card dispo"><h3 class="sec">${esc(t("dispoSec"))}</h3><small class="hint">${esc(t("dispoHint"))}</small>
    <div class="grid2"><div class="field"><label for="dp-lead">${esc(t("leadLbl"))}</label><input id="dp-lead" type="number" min="0" max="60" step="1" class="num" value="${esc(P.lead_days || 0)}"><small class="hint">${esc(t("leadLblX"))}</small></div>
      <div class="field"><label for="dp-cap">${esc(t("capLbl"))}</label><input id="dp-cap" type="number" min="1" max="500" step="1" class="num" value="${esc(P.daily_cap ?? "")}" placeholder="${esc(t("capPh"))}"><small class="hint">${esc(t("capLblX"))}</small></div></div>
    <div class="field"><label for="dp-slots">🕒 ${esc(t("slotsLbl"))}</label><input id="dp-slots" dir="ltr" value="${esc((Array.isArray(P.time_slots) ? P.time_slots : []).join(", "))}" placeholder="10:00-13:00, 16:00-20:00"><small class="hint">${esc(t("slotsHint"))}</small></div>
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="dp-save">${esc(t("save"))}</button></div>
    <div class="vacset ${onVac ? "on" : ""}"><h4>🌴 ${esc(t("vacSec"))}</h4>
      ${onVac ? `<p><b>${esc(t("vacOn"))}</b> ${esc(t("vacUntil"))} <b>${esc(fmtDay(P.vacation_until))}</b>${P.vacation_msg ? ` — « ${esc(P.vacation_msg)} »` : ""}</p>
        <button type="button" class="btn" data-act="vac-off">${esc(t("vacStop"))}</button>`
      : `<small class="hint">${esc(t("vacHint"))}</small><div class="grid2"><div class="field"><label for="vac-until">${esc(t("vacUntil"))}</label><input id="vac-until" type="date" min="${today}"></div>
        <div class="field"><label for="vac-msg">${esc(t("vacMsg"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="vac-msg" maxlength="200" placeholder="${esc(t("vacDefault"))}"></div></div>
        <button type="button" class="btn" data-act="vac-on">🌴 ${esc(t("vacStart"))}</button>`}</div></section>`;
}
function dOptsCard() {
  if (!S.dopts) S.dopts = JSON.parse(JSON.stringify(Array.isArray(S.profile.delivery_options) ? S.profile.delivery_options : []));
  return `<section class="card"><h3 class="sec">${esc(t("dOptsSec"))}</h3><small class="hint">${esc(t("dOptsHint"))}</small>
    ${S.dopts.map((d, i) => `<div class="optrow dopt"><input data-do="n" data-i="${i}" value="${esc(d.n)}" placeholder="${esc(t("dOptName"))}" maxlength="60">
      <input data-do="p" data-i="${i}" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(d.p)}" placeholder="0 ${esc(t("cur"))}">
      <button type="button" class="btn ghost" data-act="do-del" data-i="${i}" aria-label="×">×</button></div>`).join("")}
    <div class="actions" style="border:0;padding:0">${S.dopts.length < 5 ? `<button type="button" class="btn" data-act="do-add">${esc(t("dOptAdd"))}</button>` : ""}<span class="spacer"></span>
      <button type="button" class="btn primary" data-act="do-save">${esc(t("save"))}</button></div></section>`;
}
document.addEventListener("input", e => { const d = e.target.dataset; if (d && d.do && S.dopts) S.dopts[+d.i][d.do] = e.target.value; });




/* ------------------------------------------------------------------ suivi de commande (cliente) */
let TRK = null;
const trackUrl = tok => SITE + "?track=" + encodeURIComponent(tok || "");
function rememberTrack(slug, no, tok) {
  try { const k = "daftar-track-" + slug, a = JSON.parse(localStorage.getItem(k) || "[]").filter(x => x.t !== tok);
    a.unshift({no, t:tok, at:Date.now()}); localStorage.setItem(k, JSON.stringify(a.slice(0, 8))); } catch (e) {}
}
function myTracks(slug) { try { return JSON.parse(localStorage.getItem("daftar-track-" + slug) || "[]").filter(x => Date.now() - x.at < 60 * 864e5); } catch (e) { return []; } }
async function loadTrack() {
  if (!TRK) { TRK = {loading:true}; renderTrack(); }
  try {
    const r = await sb.rpc("track_order", {p_token:TRACK_TOKEN});
    if (r.error) throw r.error;
    TRK = r.data ? {o:r.data, rate:(TRK && TRK.rate) || 0, rvc:(TRK && TRK.rvc) || ""} : {err:"notfound"};
    if (r.data && !TRK.loyAsked) { TRK.loyAsked = true; sb.rpc("loyalty_status", {p_token:TRACK_TOKEN}).then(x => { if (!x.error && x.data) { TRK.loy = x.data; renderTrack(); } }, () => {}); }
    if (r.data && !TRK.langSet) { let chosen = null; try { chosen = localStorage.getItem("daftar-lang"); } catch (e) {} if (!T[chosen] && T[r.data.shop.lang]) lang = r.data.shop.lang; }
  } catch (e) { console.error(e); TRK = {err:"load"}; }
  renderTrack();
}
function renderTrack() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("fab").hidden = true;
  const app = $("app");
  if (TRK.loading) { app.innerHTML = skel("grid"); return; }
  if (TRK.err) { app.innerHTML = `<div class="auth"><p class="logo">Daftar<b>.</b></p><div class="banner">${esc(TRK.err === "notfound" ? t("trkNotFound") : t("err"))}</div></div>`; return; }
  const o = TRK.o, sh = o.shop, wa = waNumber(sh.whatsapp);
  const when = d => d ? new Date(d).toLocaleString(LOCALE[lang], {weekday:"short", day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}) : "";
  const refused = o.status === "refused";
  const steps = [["pending", "trkS1", o.created_at], ["shipping", "trkS2", o.shipped_at], [refused ? "refused" : "delivered", refused ? "trkS3r" : "trkS3", refused ? o.refused_at : o.delivered_at]];
  const cur = {pending:0, shipping:1, delivered:2, refused:2}[o.status] ?? 0;
  const items = (o.items || []).map(i => `<div><span>${esc(i.name)} × <span class="num">${esc(i.qty)}</span></span><b class="num">${money((+i.qty || 0) * (+i.price || 0))}</b></div>`).join("");
  const msg = `مرحباً، أستفسر عن طلبي رقم #${o.no}`;
  app.innerHTML = `<header class="top pubhead"><div class="brand pubbrand">${sh.logo ? `<span class="avatar" style="--s:44px"><img src="${esc(sh.logo)}" alt=""></span>` : ""}<h1>${esc(sh.name)}</h1></div>${langSwitch()}</header>
    <section class="card trk">
      <span class="eyebrow">${esc(t("pubOrderNo"))} <span class="num">#${esc(o.no)}</span></span>
      <h2>${esc(t({pending:"trkH1", shipping:"trkH2", delivered:"trkH3", refused:"trkH3r"}[o.status] || "trkH1"))}${o.first_name ? ` <span class="muted">· ${esc(o.first_name)}</span>` : ""}</h2>
      <ol class="steps">${steps.map(([k, l, d], i) => `<li class="${i < cur || (i === cur && (o.status === "delivered")) ? "done" : i === cur ? (refused ? "bad" : "now") : ""}">
        <span class="dot">${i < cur || o.status === "delivered" && i === cur ? "✓" : refused && i === cur ? "✕" : i + 1}</span>
        <span class="st"><b>${esc(t(l))}</b>${d && i <= cur ? `<small class="num">${esc(when(d))}</small>` : ""}</span></li>`).join("")}</ol>
      ${o.status === "shipping" && o.delivery_method ? `<p class="muted">${esc(t("deliveryMode"))} : <b>${esc(o.delivery_method)}</b></p>` : ""}
      ${o.due_date && o.status !== "delivered" && !refused ? `<p class="muted">${esc(t("due"))} : <b>${esc(fmtDue(o.due_date))}</b></p>` : ""}
      <div class="ledger num">${items}
        ${+o.delivery_fee ? `<div><span>${esc(t("pubFee"))}</span><b>${money(o.delivery_fee)}</b></div>` : ""}
        ${+o.discount ? `<div class="disc"><span>${esc(t("pubDiscount"))}</span><b>−${money(o.discount)}</b></div>` : ""}
        <div class="rest"><span>${esc(t("total"))}</span><b>${money(o.total)} ${esc(t("cur"))}</b></div></div>
      ${o.gift ? `<div class="giftinfo">🎁 <div><b>${esc(t("giftTitle"))}${o.gift.to ? ` · ${esc(t("giftFor"))} ${esc(o.gift.to)}` : ""}</b>${o.gift.msg ? `<p>« ${esc(o.gift.msg)} »</p>` : ""}${o.gift.hide ? `<small class="muted">🚫💲 ${esc(t("giftNoPrice"))}</small>` : ""}</div></div>` : ""}
      <p class="muted">${esc(t("payment"))} : <b>${esc(t(o.payment || "cod"))}</b> ${o.paid ? `<span class="pill delivered">${esc(t("payPaid"))}</span>` : ""}</p>
      ${o.payment === "cliq" && !o.paid && sh.cliq && !refused ? `<div class="alias"><code dir="ltr">${esc(sh.cliq)}</code><button type="button" class="btn" data-act="copy" data-v="${esc(sh.cliq)}">${ico("link", 17)}${esc(t("copy"))}</button></div>` : ""}
      <div class="actions" style="border:0;padding:0">
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("trkContact"))}</a>` : ""}
        <span class="spacer"></span><a class="btn" href="${esc(shopUrl(sh.slug))}">${esc(t("trkShop"))}</a></div>
      ${(o.items || []).some(i => i.pid) ? `<button type="button" class="btn primary wide" data-act="trk-reorder">🔁 ${esc(t("reorder"))}</button>` : ""}
      ${o.payment === "card" && !o.paid && o.status !== "refused" ? `<div class="cardbox">💳 <span>${esc(t("cardWait"))}</span><button type="button" class="btn primary" data-act="card-pay" data-v="${esc(TRACK_TOKEN)}">${esc(t("cardPayNow"))}</button></div>` : ""}
      ${o.ship_ref ? `<div class="shipbox">📦 <span>${esc(shipName(o.ship_company))} : <b dir="ltr">${esc(o.ship_ref)}</b></span>${shipLink(o) ? `<a class="btn sm" href="${esc(shipLink(o))}" target="_blank" rel="noopener">${esc(t("shipTrack"))} ↗</a>` : ""}</div>` : ""}
      ${TRK.loy && TRK.loy.n ? `<div class="loycard"><b>💝 ${esc(t("loyCard"))}</b><div class="loydots">${Array.from({length:TRK.loy.n}, (_, i) => `<i class="${i < Math.min(TRK.loy.progress, TRK.loy.n) ? "on" : ""}"></i>`).join("")}</div>
        <small>${esc(TRK.loy.progress >= TRK.loy.n ? t("loyReady") : t("loyLeft").replace("{k}", TRK.loy.n - TRK.loy.progress).replace("{r}", loyTxt(TRK.loy)))}</small></div>` : ""}
      ${trackReview(o)}
      <button type="button" class="btn rcbtn" data-act="trk-receipt">${esc(t("rcBtnPub"))}</button>
      <small class="muted trkupd">${esc(t("trkAuto"))}</small>
    </section><p class="powered">${esc(t("pubPowered"))}</p>`;
  applyTheme(sh.theme);
  const rc = $("rv-c"); if (rc) rc.addEventListener("input", e => { TRK.rvc = e.target.value; });
}


/* ------------------------------------------------------------------ facture / reçu imprimable */
function receiptHTML(d) {
  const sub = itemsTotal(d.items), when = new Date(d.date || Date.now()).toLocaleDateString(LOCALE[lang], {day:"numeric", month:"long", year:"numeric"});
  const payTxt = d.status === "refused" ? t("refused") : d.paid ? t("rcPaid") : t("rcToPay");
  return `<div class="rc" dir="${lang === "ar" ? "rtl" : "ltr"}">
    <div class="rc-head">
      <div class="rc-shop">${d.shop.logo ? `<img src="${esc(d.shop.logo)}" alt="">` : ""}<div><h1>${esc(d.shop.name || "")}</h1>
        ${d.shop.whatsapp ? `<div dir="ltr" class="rc-muted">${esc(d.shop.whatsapp)}</div>` : ""}${d.shop.instagram ? `<div dir="ltr" class="rc-muted">${esc(d.shop.instagram)}</div>` : ""}</div></div>
      <div class="rc-meta"><h2>${esc(t("rcTitle"))}</h2><div>${esc(t("pubOrderNo"))} <b class="num">#${esc(d.no)}</b></div><div>${esc(when)}</div></div>
    </div>
    <div class="rc-to"><span class="rc-muted">${esc(t("rcTo"))}</span><b>${esc(d.customer || "")}</b>
      ${d.phone ? `<span dir="ltr">${esc(d.phone)}</span>` : ""}${d.area || d.address ? `<span>${esc([d.area, d.address].filter(Boolean).join(" — "))}</span>` : ""}</div>
    <table class="rc-tab"><thead><tr><th>${esc(t("product"))}</th><th>${esc(t("qty"))}</th><th>${esc(t("rcUnit"))}</th><th>${esc(t("total"))}</th></tr></thead>
      <tbody>${(d.items || []).map(i => `<tr><td>${esc(i.name)}</td><td class="num">${esc(i.qty)}</td><td class="num">${money(i.price)}</td><td class="num">${money((+i.qty || 0) * (+i.price || 0))}</td></tr>`).join("")}</tbody></table>
    <div class="rc-sum num">
      <div><span>${esc(t("rcSub"))}</span><b>${money(sub)}</b></div>
      <div><span>${esc(t("pubFee"))}${d.delivery_method ? " · " + esc(d.delivery_method) : ""}</span><b>${+d.delivery_fee ? money(d.delivery_fee) : esc(t("freeDelivery"))}</b></div>
      ${+d.discount ? `<div><span>${esc(t("pubDiscount"))}${d.promo ? " (" + esc(d.promo) + ")" : ""}</span><b>−${money(d.discount)}</b></div>` : ""}
      <div class="rc-tot"><span>${esc(t("total"))}</span><b>${money(sub + (+d.delivery_fee || 0) - (+d.discount || 0))} ${esc(t("cur"))}</b></div>
    </div>
    <div class="rc-pay"><span>${esc(t("payment"))} : <b>${esc(t(d.payment || "cod"))}</b></span><span class="rc-stamp ${d.paid ? "ok" : ""}">${esc(payTxt)}</span></div>
    <p class="rc-thanks">${esc(t("rcThanks"))}</p>
    <p class="rc-foot">${esc(t("pubPowered"))}</p></div>`;
}
function printReceipt(d) {
  let box = document.getElementById("printarea");
  if (!box) { box = document.createElement("div"); box.id = "printarea"; document.body.appendChild(box); }
  box.innerHTML = receiptHTML(d);
  document.body.classList.add("printing");
  const done = () => { document.body.classList.remove("printing"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done);
  const imgs = [...box.querySelectorAll("img")].filter(i => !i.complete);
  Promise.all(imgs.map(i => new Promise(r => { i.onload = i.onerror = r; }))).then(() => setTimeout(() => { window.print(); setTimeout(done, 1500); }, 80));
}
function orderReceipt(o) {
  const P = S.profile || {};
  return {shop:{name:P.shop_name, logo:P.logo_url, whatsapp:P.whatsapp, instagram:P.instagram}, no:o.no, date:o.created_at, customer:o.customer_name, phone:o.phone,
    area:o.area, address:o.address, items:o.items, delivery_fee:o.delivery_fee, delivery_method:o.delivery_method, discount:o.discount, promo:o.promo_code,
    payment:o.payment, paid:o.paid, status:o.status};
}


/* ------------------------------------------------------------------ import Excel / CSV */
let IMP = null;
function loadXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "vendor/xlsx.mini.min.js"; sc.onload = () => res(window.XLSX); sc.onerror = rej; document.head.appendChild(sc); });
}
const normH = h => String(h || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'`._*:()\-]/g, " ").replace(/\s+/g, " ").trim();
const IMP_COLS = {
  name:["nom", "article", "produit", "nom du produit", "product", "name", "item", "اسم", "الاسم", "المنتج", "منتج", "اسم المنتج"],
  price:["prix", "prix de vente", "prix vente", "pv", "price", "selling price", "السعر", "سعر البيع"],
  cost:["prix d achat", "prix achat", "cout", "cout d achat", "pa", "cost", "purchase price", "سعر الشراء", "التكلفة"],
  category:["categorie", "category", "الفئة", "التصنيف"],
  family:["famille", "family", "العائلة"],
  description:["description", "desc", "الوصف"],
  fee:["frais de livraison", "livraison", "delivery", "delivery fee", "التوصيل", "اجرة التوصيل", "أجرة التوصيل"],
  available:["disponible", "available", "متوفر", "متاح"],
  ref:["reference", "ref", "code", "sku", "المرجع", "الرمز"],
  a:["couleur", "gout", "parfum", "color", "colour", "flavour", "flavor", "اللون", "النكهة", "الطعم"],
  b:["taille", "pointure", "poids", "volume", "size", "weight", "المقاس", "الحجم", "الوزن"],
  qty:["qt acheter", "qt achetee", "qte achetee", "quantite achetee", "qt achat", "quantite", "qte", "qt", "qty", "quantity", "purchased", "الكمية", "الكمية المشتراة"],
  instock:["qt en stock", "qte en stock", "stock", "en stock", "in stock", "الكمية في المخزون", "المخزون"]
};
function mapHeaders(hs) {
  const m = {};
  hs.forEach((h, i) => { const n = normH(h); for (const [k, list] of Object.entries(IMP_COLS)) if (m[k] == null && list.includes(n)) { m[k] = i; m["_" + k] = h; return; } });
  return m;
}
const cap1 = v => { v = String(v || "").trim(); return v ? v.charAt(0).toUpperCase() + v.slice(1) : ""; };
const numV = v => { if (v == null || v === "") return null; const n = parseFloat(String(v).replace(/\s/g, "").replace(",", ".").replace(/[^\d.\-]/g, "")); return isFinite(n) ? n : null; };
const yesV = v => !/^(non|no|0|false|لا|غير متوفر)$/i.test(String(v ?? "").trim());
async function readImportFile(file) {
  const X = await loadXlsx();
  const wb = X.read(await file.arrayBuffer(), {type:"array"});
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = X.utils.sheet_to_json(ws, {header:1, defval:"", blankrows:false, raw:true});
  // ligne d'en-têtes = la première ligne qui contient une colonne « nom/article »
  let hi = rows.findIndex(r => mapHeaders(r).name != null);
  if (hi < 0) throw new Error("no_header");
  const map = mapHeaders(rows[hi]);
  const data = rows.slice(hi + 1).filter(r => r.some(c => String(c).trim() !== ""));
  return {map, data, headers:rows[hi]};
}
function analyseImport(map, data) {
  const byName = new Map(S.products.map(p => [p.name.trim().toLowerCase(), p]));
  const prods = new Map(), stock = [], errors = [];
  data.forEach((r, i) => {
    const g = k => map[k] != null ? r[map[k]] : "";
    const name = String(g("name")).trim();
    if (!name) { errors.push(i + 2); return; }
    const key = name.toLowerCase();
    let e = prods.get(key);
    if (!e) {
      const ex = byName.get(key) || null, price = numV(g("price"));
      e = {name, existing:ex, price, cost:numV(g("cost")), category:String(g("category") || g("family") || "").trim(),
           description:String(g("description") || "").trim(), fee:numV(g("fee")), available:map.available != null ? yesV(g("available")) : null};
      prods.set(key, e);
    }
    const a = String(g("a") || "").trim(), b = String(g("b") || "").trim(), q = numV(g("qty")), ins = numV(g("instock"));
    if (a || b || q != null || ins != null) stock.push({key, ref:String(g("ref") || "").trim(), family:String(g("family") || g("category") || "").trim(), a, b, q:q != null ? q : ins});
  });
  const list = [...prods.values()];
  return {list, stock, errors, nNew:list.filter(p => !p.existing).length, nUpd:list.filter(p => p.existing).length,
    noPrice:list.filter(p => !p.existing && p.price == null).length, labA:cap1(map._a), labB:cap1(map._b)};
}
function openImport() { IMP = {step:"pick", err:""}; renderImport(); }
function renderImport() {
  const A = IMP.res;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><div class="sheet impsheet">
    <h2>📥 ${esc(t("imTitle"))}</h2>
    ${IMP.step === "pick" ? `<p class="muted">${esc(t("imIntro"))}</p>
      <div class="imcols"><b>${esc(t("imCols"))}</b> ${esc(t("imColsList"))}</div>
      <div class="actions" style="border:0;padding:0;flex-wrap:wrap"><button type="button" class="btn" data-act="im-template">⬇️ ${esc(t("imTemplate"))}</button>
        <label class="btn primary" for="im-file">📄 ${esc(t("imPick"))}</label><input type="file" id="im-file" accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" hidden></div>
      ${IMP.busy ? `<p class="muted">${esc(t("loading"))}</p>` : ""}` : ""}
    ${IMP.step === "preview" ? `<p><b>${esc(IMP.fileName)}</b> — ${A.list.length} ${esc(t("imProducts"))}</p>
      <div class="kpis">
        <div class="kpi"><span class="n num">${A.nNew}</span><span class="l">${esc(t("imNew"))}</span></div>
        <div class="kpi"><span class="n num">${A.nUpd}</span><span class="l">${esc(t("imUpd"))}</span></div>
        <div class="kpi"><span class="n num">${A.stock.length}</span><span class="l">${esc(t("imStock"))}</span></div>
        <div class="kpi ${A.errors.length ? "bad" : ""}"><span class="n num">${A.errors.length}</span><span class="l">${esc(t("imSkipped"))}</span></div></div>
      ${A.noPrice ? `<div class="banner warn">⚠️ ${A.noPrice} ${esc(t("imNoPrice"))}</div>` : ""}
      ${A.errors.length ? `<small class="muted">${esc(t("imErrRows"))} ${A.errors.length}</small>` : ""}
      <div class="sttable-wrap"><table class="sttable num"><thead><tr><th></th><th>${esc(t("name"))}</th><th>${esc(t("price"))}</th><th>${esc(t("costLbl"))}</th><th>${esc(t("catLbl"))}</th><th>${esc(t("imStock"))}</th></tr></thead>
        <tbody>${A.list.slice(0, 50).map(p => { const st = A.stock.filter(s => s.key === p.name.toLowerCase()); return `<tr><td>${p.existing ? `<span class="pill pending">${esc(t("imUpdShort"))}</span>` : `<span class="pill delivered">${esc(t("imNewShort"))}</span>`}</td>
          <td><b>${esc(p.name)}</b></td><td>${p.price != null ? money(p.price) : "—"}</td><td>${p.cost != null ? money(p.cost) : "—"}</td><td>${esc(p.category)}</td>
          <td>${st.length ? st.map(s => esc([s.a, s.b].filter(Boolean).join(" ") || "·") + (s.q != null ? " ×" + s.q : "")).join(", ") : ""}</td></tr>`; }).join("")}</tbody></table></div>
      ${A.list.length > 50 ? `<small class="muted">+ ${A.list.length - 50}…</small>` : ""}
      ${IMP.err ? `<div class="err">${esc(IMP.err)}</div>` : ""}
      <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost" data-act="im-back">← ${esc(t("imOther"))}</button><span class="spacer"></span>
        <button type="button" class="btn primary" data-act="im-go" ${IMP.busy ? "disabled" : ""}>${esc(IMP.busy ? t("imRunning") : t("imGo"))}</button></div>` : ""}
    ${IMP.step === "done" ? `<div class="banner ok">✅ ${esc(t("imDone"))} : ${IMP.done.add} ${esc(t("imNew"))} · ${IMP.done.upd} ${esc(t("imUpd"))} · ${IMP.done.st} ${esc(t("imStock"))}</div>
      ${IMP.done.fail ? `<div class="err">${IMP.done.fail} ${esc(t("imFailed"))}</div>` : ""}
      <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="close">OK</button></div>` : ""}
    ${IMP.step === "pick" && IMP.err ? `<div class="err">${esc(IMP.err)}</div>` : ""}
    ${IMP.step !== "done" ? `<div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button></div>` : ""}
  </div></div>`;
  const fi = $("im-file");
  if (fi) fi.addEventListener("change", async e => { const file = e.target.files && e.target.files[0]; if (!file) return;
    IMP.busy = true; IMP.err = ""; renderImport();
    try { const {map, data} = await readImportFile(file); IMP.res = analyseImport(map, data); IMP.fileName = file.name; IMP.step = "preview"; if (!IMP.res.list.length) { IMP.step = "pick"; IMP.err = t("imEmpty"); } }
    catch (err) { console.error(err); IMP.err = err.message === "no_header" ? t("imNoHeader") : t("imReadErr"); }
    IMP.busy = false; renderImport(); });
}
async function runImport() {
  const A = IMP.res, done = {add:0, upd:0, st:0, fail:0};
  IMP.busy = true; renderImport();
  const idOf = new Map();
  // 1. produits nouveaux (par paquets)
  const fresh = A.list.filter(p => !p.existing);
  for (let i = 0; i < fresh.length; i += 50) {
    const chunk = fresh.slice(i, i + 50).map((p, j) => ({name:p.name.slice(0, 120), price:Math.max(0, p.price ?? 0), cost_price:p.cost != null ? Math.max(0, p.cost) : null,
      category:p.category.slice(0, 40), description:p.description.slice(0, 500), delivery_fee:p.fee != null ? Math.max(0, p.fee) : null,
      available:p.price == null ? false : (p.available ?? true), sort:S.products.length + i + j, image_url:"", options:[],
      label_a:A.labA.slice(0, 30), label_b:A.labB.slice(0, 30)}));
    const r = await sb.from("products").insert(chunk).select();
    if (r.error) { console.error(r.error); done.fail += chunk.length; continue; }
    (r.data || []).forEach(row => { S.products.push(row); idOf.set(row.name.trim().toLowerCase(), row.id); done.add++; });
  }
  // 2. produits existants : mise à jour des champs fournis
  for (const p of A.list.filter(p => p.existing)) {
    const body = {};
    if (p.price != null) body.price = Math.max(0, p.price);
    if (p.cost != null) body.cost_price = Math.max(0, p.cost);
    if (p.category) body.category = p.category.slice(0, 40);
    if (p.description) body.description = p.description.slice(0, 500);
    if (p.fee != null) body.delivery_fee = Math.max(0, p.fee);
    if (p.available != null) body.available = p.available;
    idOf.set(p.name.toLowerCase(), p.existing.id);
    if (!Object.keys(body).length) continue;
    const r = await sb.from("products").update(body).eq("id", p.existing.id).select().single();
    if (r.error) { console.error(r.error); done.fail++; } else { upsertLocal(S.products, r.data); done.upd++; }
  }
  // 3. lignes de stock : mise à jour si la variante existe, sinon création
  const ins = [];
  for (const s of A.stock) {
    const pid = idOf.get(s.key); if (!pid) continue;
    const ex = (S.stock || []).find(r => r.product_id === pid && String(r.color).toLowerCase() === s.a.toLowerCase() && String(r.size).toLowerCase() === s.b.toLowerCase());
    if (ex) { const body = {}; if (s.q != null) body.qty_in = Math.max(0, Math.floor(s.q)); if (s.ref) body.ref = s.ref.slice(0, 40); if (s.family) body.family = s.family.slice(0, 60);
      if (!Object.keys(body).length) continue;
      const r = await sb.from("stock_items").update(body).eq("id", ex.id).select().single(); if (r.error) done.fail++; else { upsertLocal(S.stock, r.data); done.st++; } }
    else ins.push({product_id:pid, ref:s.ref.slice(0, 40), family:s.family.slice(0, 60), color:s.a.slice(0, 40), size:s.b.slice(0, 20), qty_in:Math.max(0, Math.floor(s.q || 0))});
  }
  const seen = new Set(), uniq = ins.filter(x => { const k = x.product_id + "|" + x.color.toLowerCase() + "|" + x.size.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  for (let i = 0; i < uniq.length; i += 100) {
    const r = await sb.from("stock_items").insert(uniq.slice(i, i + 100)).select();
    if (r.error) { console.error(r.error); done.fail += Math.min(100, uniq.length - i); } else { S.stock = (S.stock || []).concat(r.data || []); done.st += (r.data || []).length; }
  }
  IMP.busy = false; IMP.step = "done"; IMP.done = done; renderImport(); render();
}
async function downloadTemplate() {
  const X = await loadXlsx();
  const head = lang === "ar" ? ["المرجع", "المنتج", "الفئة", "السعر", "سعر الشراء", "اللون", "المقاس", "الكمية المشتراة", "الوصف"]
             : lang === "en" ? ["Reference", "Item", "Category", "Price", "Purchase price", "Colour", "Size", "Qty bought", "Description"]
             : ["Référence", "Article", "Catégorie", "Prix", "Prix d'achat", "Couleur", "Taille", "QT achetée", "Description"];
  const ex = [["1001", "Pyjama", "Vêtements", 12, 6, "rouge", "M", 10, ""], ["1001", "Pyjama", "Vêtements", 12, 6, "rouge", "L", 8, ""], ["1002", "Cake chocolat", "Gâteaux", 18, 9, "", "", "", "Gâteau 8 parts"]];
  const ws = X.utils.aoa_to_sheet([head].concat(ex)); ws["!cols"] = head.map(() => ({wch:16}));
  const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, "Produits");
  X.writeFile(wb, "daftar-modele-produits.xlsx");
}

/* ------------------------------------------------------------------ tableau de bord */
function dashRange(k) {
  const now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), day = 864e5;
  const r = {today:[d0, new Date(+d0 + day)], d7:[new Date(+d0 - 6 * day), new Date(+d0 + day)], d30:[new Date(+d0 - 29 * day), new Date(+d0 + day)],
    month:[new Date(now.getFullYear(), now.getMonth(), 1), new Date(now.getFullYear(), now.getMonth() + 1, 1)],
    prev:[new Date(now.getFullYear(), now.getMonth() - 1, 1), new Date(now.getFullYear(), now.getMonth(), 1)],
    year:[new Date(now.getFullYear(), 0, 1), new Date(now.getFullYear() + 1, 0, 1)]}[k];
  return r;
}
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const baseName = n => String(n || "").replace(/\s*[(\[].*$/, "").trim() || String(n || "");
function costOf(i) { const p = S.products.find(x => x.id === i.product_id) || S.products.find(x => x.name === baseName(i.name)) || S.products.find(x => x.name === i.name);
  return p && p.cost_price != null ? +p.cost_price : null; }
function dashStats(from, to) {
  const inR = d => { const x = new Date(d); return x >= from && x < to; };
  const got = S.orders.filter(o => inR(o.created_at));
  const dl = S.orders.filter(o => o.status === "delivered" && inR(o.delivered_at || o.updated_at || o.created_at));
  const sales = dl.reduce((a, o) => a + orderTotal(o), 0), fees = dl.reduce((a, o) => a + (+o.delivery_fee || 0), 0);
  const ref = got.filter(o => o.status === "refused").length, done = got.filter(o => o.status === "delivered" || o.status === "refused").length;
  const collected = dl.filter(o => o.paid).reduce((a, o) => a + orderTotal(o), 0);
  let cogs = 0, prodSales = 0, covSales = 0; const missing = new Set();
  dl.forEach(o => (o.items || []).forEach(i => { const q = +i.qty || 0, c = costOf(i), v = q * (+i.price || 0); prodSales += v;
    if (c == null) missing.add(baseName(i.name)); else { cogs += q * c; covSales += v; } }));
  const discs = dl.reduce((a, o) => a + (+o.discount || 0), 0);
  return {discs, cogs, prodSales, profit:covSales - cogs - discs, margin:covSales ? (covSales - cogs) / covSales : null, missing:[...missing], got, dl, sales, fees, n:dl.length, avg:dl.length ? sales / dl.length : 0, refuse:done ? ref / done : null,
          collected, toCollect:sales - collected, online:got.filter(o => o.source === "shop").length};
}
// --- rapport mensuel (imprimable en PDF, partageable)
let RP = null;
const monthLbl = (y, m) => new Date(y, m, 1).toLocaleDateString(LOCALE[lang], {month:"long", year:"numeric"});
function reportData(y, m) {
  const from = new Date(y, m, 1), to = new Date(y, m + 1, 1), pf = new Date(y, m - 1, 1);
  const cur = dashStats(from, to), prev = dashStats(pf, from);
  const ex = S.staff ? [] : expIn(from, to), exP = S.staff ? [] : expIn(pf, from);
  const exT = ex.reduce((a, e) => a + +e.amount, 0), exPT = exP.reduce((a, e) => a + +e.amount, 0);
  const firstOf = new Map(); S.orders.forEach(o => { const k = o.customer_id || o.phone; if (!k) return; const d = new Date(o.created_at); if (!firstOf.has(k) || d < firstOf.get(k)) firstOf.set(k, d); });
  const newC = [...firstOf.values()].filter(d => d >= from && d < to).length, newCP = [...firstOf.values()].filter(d => d >= pf && d < from).length;
  const vis = (a, b) => ((S.visits && S.visits.rows) || []).filter(v => { const d = new Date(v.day + "T00:00:00"); return d >= a && d < b; }).reduce((x, v) => x + (+v.views || 0), 0);
  const agg = (rows, key, lab, val, q) => { const mm = new Map(); rows.forEach(r => { const k = key(r); const e = mm.get(k) || {lab:lab(r), v:0, q:0}; e.v += val(r); e.q += q(r); mm.set(k, e); }); return [...mm.values()].sort((a, b) => b.v - a.v).slice(0, 5); };
  const items = cur.dl.flatMap(o => o.items || []);
  return {y, m, from, to, cur, prev, exT, exPT, net:cur.profit - exT, netP:prev.profit - exPT, newC, newCP, visits:vis(from, to), visitsP:vis(pf, from),
    refused:cur.got.filter(o => o.status === "refused").length, delivered:cur.n,
    topP:agg(items, i => i.product_id || baseName(i.name), i => baseName(i.name), i => (+i.qty || 0) * (+i.price || 0), i => +i.qty || 0),
    topC:agg(cur.dl, o => o.customer_id || o.phone, o => o.customer_name || o.phone, o => orderTotal(o), () => 1),
    expCat:EXP_CATS.map(([c, ic]) => ({lab:ic + " " + t("ex_" + c), v:ex.filter(e => e.category === c).reduce((a, e) => a + +e.amount, 0)})).filter(x => x.v > 0).sort((a, b) => b.v - a.v)};
}
const pctTxt = (a, b) => !b ? (a > 0 ? "▲" : "") : (a >= b ? "▲ " : "▼ ") + Math.abs(Math.round((a - b) / Math.abs(b) * 100)) + "%";
function reportHTML(d) {
  const P = S.profile || {}, c = d.cur, cur = t("cur");
  const row = (l, v, a, b) => `<tr><td>${esc(t(l))}</td><td class="num"><b>${v}</b></td><td class="num ${a >= b ? "up" : "down"}">${b == null ? "" : esc(pctTxt(a, b))}</td></tr>`;
  const list = (title, rows, qty) => `<h3>${esc(t(title))}</h3>${rows.length ? `<table class="rpt">${rows.map((r, i) => `<tr><td class="num">${i + 1}</td><td>${esc(r.lab)}</td><td class="num">${qty ? r.q + " ×" : ""}</td><td class="num"><b>${money(r.v)}</b> ${esc(cur)}</td></tr>`).join("")}</table>` : `<p class="muted">—</p>`}`;
  return `<div class="rpdoc" dir="${lang === "ar" ? "rtl" : "ltr"}">
    <div class="rp-head">${P.logo_url ? `<img src="${esc(P.logo_url)}" alt="">` : ""}<div><h1>${esc(P.shop_name || "Daftar")}</h1><p>${esc(t("rpTitle"))} — <b>${esc(monthLbl(d.y, d.m))}</b></p></div></div>
    ${!c.got.length && !c.dl.length && !d.exT ? `<p class="muted">${esc(t("rpNone"))}</p>` : ""}
    <table class="rpt kpi"><tr><th></th><th></th><th>${esc(t("rpVs"))}</th></tr>
      ${row("rpSales", money(c.sales) + " " + cur, c.sales, d.prev.sales)}
      ${row("rpOrders", c.got.length, c.got.length, d.prev.got.length)}
      ${row("rpDelivered", d.delivered, d.delivered, d.prev.n)}
      ${row("rpRefused", d.refused, -d.refused, -d.prev.got.filter(o => o.status === "refused").length)}
      ${row("rpAvg", money(c.avg) + " " + cur, c.avg, d.prev.avg)}
      ${row("rpGross", money(c.profit) + " " + cur, c.profit, d.prev.profit)}
      ${S.staff ? "" : row("rpExp", money(d.exT) + " " + cur, -d.exT, -d.exPT)}
      ${S.staff ? "" : row("rpNet", money(d.net) + " " + cur, d.net, d.netP)}
      ${row("rpNewC", d.newC, d.newC, d.newCP)}
      ${row("rpVisits", d.visits, d.visits, d.visitsP)}
      <tr><td>${esc(t("rpConv"))}</td><td class="num"><b>${d.visits ? Math.round(c.online / d.visits * 1000) / 10 + "%" : "—"}</b></td><td></td></tr></table>
    ${list("rpTopP", d.topP, true)}${list("rpTopC", d.topC)}
    ${!S.staff && d.expCat.length ? list("rpExpCat", d.expCat) : ""}
    <p class="rp-foot">${esc(t("rpGen"))} ${esc(new Date().toLocaleDateString(LOCALE[lang], {day:"numeric", month:"long", year:"numeric"}))}</p></div>`;
}
function reportText(d) {
  const P = S.profile || {}, c = d.cur, cur = t("cur");
  return [`📄 ${t("rpTitle")} — ${P.shop_name || ""} — ${monthLbl(d.y, d.m)}`, "",
    `💰 ${t("rpSales")} : ${money(c.sales)} ${cur} (${pctTxt(c.sales, d.prev.sales)})`, `🧾 ${t("rpOrders")} : ${c.got.length} · ${t("rpDelivered")} : ${d.delivered}`,
    `🛒 ${t("rpAvg")} : ${money(c.avg)} ${cur}`, `📈 ${t("rpGross")} : ${money(c.profit)} ${cur}`,
    S.staff ? "" : `💸 ${t("rpExp")} : ${money(d.exT)} ${cur}`, S.staff ? "" : `✅ ${t("rpNet")} : ${money(d.net)} ${cur}`,
    `👋 ${t("rpNewC")} : ${d.newC}`, d.topP.length ? `🏆 ${t("rpTopP")} : ${d.topP.slice(0, 3).map(r => r.lab).join("، ")}` : ""].filter(Boolean).join("\n");
}
function openReport(y, m) {
  if (!S.expenses && !S.staff) loadExpenses();
  if (!S.visits) { S.visits = {loading:true, rows:[]}; sb.from("shop_visits").select("*").eq("seller_id", S.shopId).then(r => { S.visits = {rows:(!r.error && r.data) || []}; if (RP) renderReport(); }, () => {}); }
  if (y == null) { const n = new Date(); const d = new Date(n.getFullYear(), n.getMonth() - (n.getDate() <= 7 ? 1 : 0), 1); y = d.getFullYear(); m = d.getMonth(); }
  RP = {y, m}; renderReport();
}
function renderReport() {
  const d = reportData(RP.y, RP.m), n = new Date();
  const opts = Array.from({length:12}, (_, i) => { const x = new Date(n.getFullYear(), n.getMonth() - i, 1); return [x.getFullYear(), x.getMonth()]; });
  const P = S.profile || {}, mine = waNumber(P.whatsapp);
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="sheet rpsheet">
    <div class="card-h"><h2>📄 ${esc(t("rpTitle"))}</h2><select id="rp-m" aria-label="${esc(t("rpMonth"))}">${opts.map(([yy, mm]) => `<option value="${yy}-${mm}" ${yy === RP.y && mm === RP.m ? "selected" : ""}>${esc(monthLbl(yy, mm))}</option>`).join("")}</select></div>
    <div class="rpview">${reportHTML(d)}</div>
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn primary" data-act="rp-print">🖨 ${esc(t("rpPrint"))}</button>
      <a class="btn wa" href="https://wa.me/${mine || ""}?text=${encodeURIComponent(reportText(d))}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("rpWa"))}</a>
      <a class="btn" href="mailto:${esc(S.user ? S.user.email : "")}?subject=${encodeURIComponent(t("rpTitle") + " — " + monthLbl(d.y, d.m))}&body=${encodeURIComponent(reportText(d))}">✉️ ${esc(t("rpMail"))}</a>
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("close"))}</button></div></div></div>`;
  $("rp-m").addEventListener("change", e => { const [yy, mm] = e.target.value.split("-").map(Number); RP = {y:yy, m:mm}; renderReport(); });
}
function renderDash() {
  const k = S.dash || "month", [from, to] = dashRange(k), span = to - from, prev = dashStats(new Date(+from - span), from), cur = dashStats(from, to);
  $("toolbar").innerHTML = `<div class="chips dashper">${[["today","dToday"],["d7","d7"],["d30","d30"],["month","dMonth"],["prev","dPrevMonth"],["year","dYear"]].map(([v, l]) =>
    `<button type="button" class="chip" data-act="dash-per" data-v="${v}" aria-pressed="${k === v}">${esc(t(l))}</button>`).join("")}</div><button type="button" class="btn" data-act="rp-open">📄 ${esc(t("rpBtn"))}</button>`;
  const delta = (a, b) => { if (!b) return a > 0 ? `<small class="delta up">▲ ${esc(t("dNew"))}</small>` : ""; const p = Math.round((a - b) / Math.abs(b) * 100); return `<small class="delta ${p >= 0 ? "up" : "down"}">${p >= 0 ? "▲" : "▼"} ${Math.abs(p)}% <span>${esc(t("dVsPrev"))}</span></small>`; };
  const tile = (l, v, extra) => `<div class="dtile"><span class="l">${esc(t(l))}</span><span class="v num">${v}</span>${extra || ""}</div>`;
  const inProg = S.orders.filter(o => o.status === "pending" || o.status === "shipping");
  // série temporelle
  const monthly = k === "year", buckets = [];
  if (monthly) for (let m = 0; m < 12; m++) buckets.push({key:from.getFullYear() + "-" + String(m + 1).padStart(2, "0"), lbl:new Date(from.getFullYear(), m, 1).toLocaleDateString(LOCALE[lang], {month:"short"}), v:0, n:0});
  else { const startD = k === "today" ? new Date(+from - 6 * 864e5) : from; for (let d = new Date(startD); d < to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) buckets.push({key:ymd(d), lbl:d.getDate() + "", full:fmtShort(d), v:0, n:0}); }
  const chartFrom = monthly ? from : new Date(buckets[0].key + "T00:00:00");
  S.orders.filter(o => o.status === "delivered").forEach(o => { const d = new Date(o.delivered_at || o.updated_at || o.created_at); if (d < chartFrom || d >= to) return;
    const key = monthly ? d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") : ymd(d); const b = buckets.find(x => x.key === key); if (b) { b.v += orderTotal(o); b.n++; } });
  const max = Math.max(1, ...buckets.map(b => b.v)), W = Math.max(300, Math.min(640, (window.innerWidth || 640) - 70)), H = 180, pad = 22, bw = (W - 8) / buckets.length, gap = Math.min(6, bw * 0.25);
  const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))); return Math.ceil(v / p) * p; }, top = nice(max);
  const showLbl = i => buckets.length <= 12 || i % Math.ceil(buckets.length / 10) === 0 || i === buckets.length - 1;
  const chart = `<svg class="dchart" viewBox="0 0 ${W} ${H + pad}" role="img" aria-label="${esc(t(monthly ? "dChartM" : "dChart"))}">
    ${[0, .5, 1].map(f => `<line x1="0" x2="${W}" y1="${(H - f * (H - 14)).toFixed(1)}" y2="${(H - f * (H - 14)).toFixed(1)}" class="grid"/>`).join("")}
    <text x="${lang === "ar" ? W : 0}" y="10" class="ax" direction="ltr" text-anchor="${lang === "ar" ? "end" : "start"}">${money(top).replace(/\.000$/, "")} ${esc(t("cur"))}</text>
    ${buckets.map((b, i) => { const h = b.v ? Math.max(3, b.v / top * (H - 14)) : 0, x = (lang === "ar" ? W - 4 - (i + 1) * bw : 4 + i * bw) + gap / 2, w = bw - gap;
      return `<g class="bar"><rect class="hit" x="${x}" y="0" width="${w}" height="${H}"/>${h ? `<path d="M${x},${H} v${-(h - 3)} q0,-3 3,-3 h${w - 6} q3,0 3,3 v${h - 3} z" class="mark"/>` : ""}
        <title>${esc(b.full || b.lbl)} — ${money(b.v)} ${t("cur")} · ${b.n} ${t("dOrdersN")}</title>
        ${showLbl(i) ? `<text x="${x + w / 2}" y="${H + 15}" class="ax" text-anchor="middle">${esc(b.lbl)}</text>` : ""}</g>`; }).join("")}
    <line x1="0" x2="${W}" y1="${H}" y2="${H}" class="base"/></svg>`;
  // classements
  const agg = (keyF, labF) => { const m = new Map(); cur.dl.forEach(o => keyF(o).forEach(([kk, lab, q, v]) => { const e = m.get(kk) || {lab, q:0, v:0, n:0}; e.q += q; e.v += v; e.n++; m.set(kk, e); })); return [...m.values()].sort((a, b) => b.v - a.v).slice(0, 5); };
  const topP = agg(o => (o.items || []).map(i => [i.product_id || baseName(i.name), baseName(i.name), +i.qty || 0, (+i.qty || 0) * (+i.price || 0)]));
  const topPr = (() => { const m = new Map(); cur.dl.forEach(o => (o.items || []).forEach(i => { const c = costOf(i); if (c == null) return;
    const kk = i.product_id || baseName(i.name), e = m.get(kk) || {lab:baseName(i.name), q:0, v:0, n:0}; e.q += +i.qty || 0; e.v += (+i.qty || 0) * ((+i.price || 0) - c); m.set(kk, e); }));
    return [...m.values()].filter(e => e.v > 0).sort((a, b) => b.v - a.v).slice(0, 5); })();
  const topC = agg(o => [[o.customer_id || o.phone || o.customer_name, o.customer_name || o.phone, 1, orderTotal(o)]]);
  const topA = agg(o => [[(o.area || "—").split(" – ")[0], (o.area || "—").split(" – ")[0], 1, orderTotal(o)]]);
  const rank = (title, rows, qLbl) => `<section class="card"><h3 class="sec">${esc(t(title))}</h3>${rows.length ? `<div class="rank">${rows.map((r, i) =>
    `<div class="rrow"><span class="rn num">${i + 1}</span><span class="rl"><b>${esc(r.lab)}</b><span class="rbar"><i style="width:${Math.max(4, r.v / rows[0].v * 100).toFixed(0)}%"></i></span></span>
      <span class="rq num">${qLbl === "qty" ? r.q + " × " : r.n + " "}<small>${esc(qLbl === "qty" ? "" : t("dOrdersN"))}</small></span><b class="rv num">${money(r.v)}</b></div>`).join("")}</div>` : `<p class="muted">${esc(t("dNone"))}</p>`}</section>`;
  const kpi = (l, v, d, sub, cls) => `<div class="dk ${cls || ""}"><span class="l">${esc(t(l))}</span><span class="v num">${v}</span><span class="dl">${d || `<small class="delta flat">— ${esc(t("dVsPrev"))}</small>`}</span>${sub ? `<small class="muted">${sub}</small>` : ""}</div>`;
  if (!S.visits) { S.visits = {loading:true, rows:[]}; sb.from("shop_visits").select("*").eq("seller_id", S.shopId).then(r => { S.visits = {rows:(!r.error && r.data) || [], ok:!r.error}; if (S.tab === "dash") render(); }, () => { S.visits = {rows:[]}; }); }
  const vIn = (a, b) => (S.visits.rows || []).filter(v => { const d = new Date(v.day + "T00:00:00"); return d >= a && d < b; }).reduce((x, v) => x + (+v.views || 0), 0);
  const visC = vIn(from, to), visP = vIn(new Date(+from - span), from), conv = visC ? cur.online / visC : null;
  if (!S.expenses && !S.staff) loadExpenses();
  const exC = S.staff ? 0 : expIn(from, to).reduce((a, e) => a + +e.amount, 0), exP = S.staff ? 0 : expIn(new Date(+from - span), from).reduce((a, e) => a + +e.amount, 0);
  const netC = cur.profit - exC, netP = prev.profit - exP;
  const hasSales = buckets.some(b => b.v), anyRank = topP.length || topC.length || topPr.length || topA.length;
  $("list").innerHTML = `
    <div class="dkpis">
      ${kpi("dSales", `${money(cur.sales)} <small>${esc(t("cur"))}</small>`, delta(cur.sales, prev.sales), `${cur.n} ${esc(t("hDelivered"))}`, "main")}
      ${kpi("dProfit", `<span class="${cur.profit >= 0 ? "pos" : "neg"}">${money(cur.profit)}</span> <small>${esc(t("cur"))}</small>`, delta(cur.profit, prev.profit), cur.margin != null ? `${esc(t("dMargin"))} <b>${Math.round(cur.margin * 100)}%</b>` : "")}
      ${kpi("dOrders", cur.got.length, delta(cur.got.length, prev.got.length), `${esc(t("dOnline"))} : ${cur.online}`)}
      ${kpi("dAvg", `${money(cur.avg)} <small>${esc(t("cur"))}</small>`, delta(cur.avg, prev.avg))}
    </div>
    <div class="dkpis ${S.staff ? "two" : "three"}">
      ${S.staff ? "" : kpi("exNet", `<span class="${netC >= 0 ? "pos" : "neg"}">${money(netC)}</span> <small>${esc(t("cur"))}</small>`, delta(netC, netP), `${esc(t("exTotal"))} −${money(exC)} · <button type="button" class="linkbtn" data-act="tab" data-k="expenses">${esc(t("exSee"))}</button>`)}
      ${kpi("dVisits", visC, delta(visC, visP), esc(t("dVisitsX")))}
      ${kpi("dConv", conv == null ? "—" : (Math.round(conv * 1000) / 10) + "%", "", `${cur.online} ${esc(t("dOnline"))} / ${visC} ${esc(t("dVisitsS"))}`)}
    </div>
    ${cur.missing.length ? `<div class="banner warn">⚠️ <b>${cur.missing.length}</b> ${esc(t("dNoCost"))} <span class="muted">(${esc(cur.missing.slice(0, 4).join("، "))}${cur.missing.length > 4 ? "…" : ""})</span> <button type="button" class="btn sm" data-act="tab" data-k="products">${esc(t("dAddCost"))}</button></div>` : ""}
    <section class="card"><h3 class="sec">${esc(t(monthly ? "dChartM" : "dChart"))}</h3>${hasSales ? chart + `
      <details class="dtable"><summary>${esc(t("dTable"))}</summary><table class="sttable num"><tbody>${buckets.filter(b => b.v).map(b => `<tr><td>${esc(b.full || b.lbl)}</td><td>${b.n} ${esc(t("dOrdersN"))}</td><td><b>${money(b.v)}</b></td></tr>`).join("")}</tbody></table></details>`
      : emptyBox("dash", t("dChartEmpty"), "")}</section>
    <details class="card dmore" open><summary><h3 class="sec">${esc(t("dMoreCash"))}</h3></summary>
      <div class="kv"><span>${esc(t("dCollected"))}</span><b class="num">${money(cur.collected)} ${esc(t("cur"))}</b></div>
      <div class="kv"><span>${esc(t("dToCollect"))}</span><b class="num">${money(cur.toCollect)} ${esc(t("cur"))}</b></div>
      <div class="kv"><span>${esc(t("dInProgress"))} <small class="muted">(${inProg.length} ${esc(t("dOrdersN"))})</small></span><b class="num">${money(inProg.reduce((a, o) => a + orderTotal(o), 0))} ${esc(t("cur"))}</b></div>
      <div class="kv"><span>${esc(t("dRefuse"))}</span><b class="num">${cur.refuse == null ? "—" : Math.round(cur.refuse * 100) + "%"} <small class="muted">${cur.got.filter(o => o.status === "refused").length} / ${cur.got.filter(o => o.status === "delivered" || o.status === "refused").length}</small></b></div>
      ${cur.fees ? `<div class="kv"><span>${esc(t("dDeliveryFees"))}</span><b class="num">${money(cur.fees)} ${esc(t("cur"))}</b></div>` : ""}</details>
    <details class="card dmore"><summary><h3 class="sec">${esc(t("dMoreCost"))}</h3></summary>
      <div class="kv"><span>${esc(t("dProdSales"))}</span><b class="num">${money(cur.prodSales)} ${esc(t("cur"))}</b></div>
      ${cur.discs ? `<div class="kv"><span>${esc(t("dDiscounts"))}</span><b class="num">−${money(cur.discs)} ${esc(t("cur"))}</b></div>` : ""}
      <div class="kv"><span>${esc(t("dCost"))}</span><b class="num">−${money(cur.cogs)} ${esc(t("cur"))}</b></div>
      <div class="kv tot"><span>${esc(t("dProfit"))}</span><b class="num ${cur.profit >= 0 ? "pos" : "neg"}">${money(cur.profit)} ${esc(t("cur"))}</b></div>
      ${S.staff ? "" : `<div class="kv"><span>${esc(t("exTotal"))}</span><b class="num">−${money(exC)} ${esc(t("cur"))}</b></div>
      <div class="kv tot"><span>${esc(t("exNet"))}</span><b class="num ${netC >= 0 ? "pos" : "neg"}">${money(netC)} ${esc(t("cur"))}</b></div>`}
      <small class="hint">${esc(t("dProfitHint"))}</small></details>
    ${anyRank ? `<div class="dgrid">${topP.length ? rank("dTopProducts", topP, "qty") : ""}${topC.length ? rank("dTopCustomers", topC, "n") : ""}${topPr.length ? rank("dTopProfit", topPr, "qty") : ""}${topA.length ? rank("dTopAreas", topA, "n") : ""}</div>` : ""}`;
}

/* ------------------------------------------------------------------ gestion de stock (Stock pro) */
const labA = p => (p && p.label_a) || t("stColor"), labB = p => (p && p.label_b) || t("stSize");
// Physique = achetée + corrections − vendue − perdue ; Disponible = physique − réservée
const stPhys = r => (+r.qty_in || 0) + (+r.qty_adj || 0) - (+r.qty_sold || 0) - (+r.qty_lost || 0);
const stAvail = r => Math.max(0, stPhys(r) - (+r.qty_reserved || 0));
const stAlert = r => r.alert_at == null ? 3 : +r.alert_at;
const stLevel = r => { const a = stAvail(r); return a === 0 ? "out" : a <= stAlert(r) ? "low" : ""; };
const prodName = id => (S.products.find(p => p.id === id) || {}).name || "—";
const varLbl = r => [r.color, r.size].filter(Boolean).join(" · ");
let SF = null, SA = null;
async function refreshStock() {
  const r = await sb.from("stock_items").select("*").eq("seller_id", S.shopId).order("created_at");
  if (!r.error && r.data) S.stock = r.data;
  S.stFresh = true;
}
function stockValues(rows) {
  let cost = 0, sale = 0, noCost = 0;
  rows.forEach(r => { const p = S.products.find(x => x.id === r.product_id) || {}, ph = Math.max(0, stPhys(r));
    if (p.cost_price != null && String(p.cost_price) !== "") cost += ph * (+p.cost_price || 0); else if (ph) noCost++;
    sale += ph * (+p.price || 0); });
  return {cost, sale, noCost};
}
function renderStock() {
  if (!S.stFresh) { S.stFresh = true; refreshStock().then(() => { if (S.tab === "stock") render(); }); }
  const view = S.stView || "list";
  const seg = `<div class="seg stseg"><button type="button" data-act="st-view" data-v="list" aria-pressed="${view === "list"}">${esc(t("stTabList"))}</button><button type="button" data-act="st-view" data-v="moves" aria-pressed="${view === "moves"}">${esc(t("stTabMoves"))}</button></div>`;
  if (view === "moves") { renderMoves(seg); return; }
  const q = (S.stq || "").toLowerCase(), flt = S.stFilter || "";
  $("toolbar").innerHTML = `${seg}<input class="search" id="stq" type="search" placeholder="${esc(t("stSearch"))}" value="${esc(S.stq || "")}">
    <span class="spacer"></span><button class="btn" data-act="st-csv">${esc(t("stExport"))}</button><button class="btn primary" data-act="st-new">${esc(t("stNew"))}</button>`;
  $("stq").addEventListener("input", e => { S.stq = e.target.value; const pos = e.target.selectionStart; renderStock(); const el = $("stq"); el.focus(); try { el.setSelectionRange(pos, pos); } catch (x) {} });
  const all = (S.stock || []).slice().sort((a, b) => prodName(a.product_id).localeCompare(prodName(b.product_id)) || String(a.color).localeCompare(String(b.color)) || (a.sort - b.sort) || String(a.size).localeCompare(String(b.size)));
  const rows = all.filter(r => (!q || [r.ref, r.family, prodName(r.product_id), r.color, r.size].join(" ").toLowerCase().includes(q)) && (!flt || stLevel(r) === flt));
  const avail = all.reduce((a, r) => a + stAvail(r), 0), phys = all.reduce((a, r) => a + Math.max(0, stPhys(r)), 0);
  const low = all.filter(r => stLevel(r) === "low").length, out = all.filter(r => stLevel(r) === "out").length;
  const V = stockValues(all);
  const prods = [...new Set(all.map(r => r.product_id))].map(id => S.products.find(p => p.id === id)).filter(Boolean);
  const same = f => prods.length && prods.every(p => f(p) === f(prods[0]));
  const hdrA = same(labA) ? labA(prods[0]) : t("stLabA"), hdrB = same(labB) ? labB(prods[0]) : t("stLabB");
  const kpi = (n, l, cls, f) => f ? `<button type="button" class="kpi ${cls || ""} ${flt === f ? "on" : ""}" data-act="st-flt" data-v="${f}" aria-pressed="${flt === f}"><span class="n num">${n}</span><span class="l">${esc(t(l))}</span></button>`
                                    : `<div class="kpi ${cls || ""}"><span class="n num">${n}</span><span class="l">${esc(t(l))}</span></div>`;
  const nums = r => ({a:stAvail(r), ph:stPhys(r)});
  const hasRef = all.some(r => r.ref), hasFam = all.some(r => r.family), hasB = all.some(r => r.size), hasA = all.some(r => r.color);
  const acts = r => `<button class="btn sm primary" data-act="st-adj" data-id="${r.id}">${esc(t("stAdj"))}</button><button class="btn ghost sm" data-act="st-edit" data-id="${r.id}">${esc(t("stEdit"))}</button>`;
  $("list").innerHTML = `<section class="card"><h3 class="sec">${esc(t("stTitle"))}</h3>
    <div class="kpis st6">${kpi(all.length, "stKTotal")}${kpi(avail, "stKStock")}${kpi(phys, "stKPhys")}${kpi(low, "stKLow", low ? "warn" : "", "low")}${kpi(out, "stKOut", out ? "bad" : "", "out")}</div>
    <div class="kpis money st2">${kpi(`${money(V.cost)} <small>${esc(t("cur"))}</small>`, "stKVal", "info")}${kpi(`${money(V.sale)} <small>${esc(t("cur"))}</small>`, "stKSale", "ok")}</div>
    ${V.noCost ? `<small class="hint">⚠️ ${V.noCost} ${esc(t("stNoCost"))} <button type="button" class="linkbtn" data-act="tab" data-k="products">${esc(t("dAddCost"))}</button></small>` : ""}
    <small class="hint">${esc(t("stLowHint2"))}</small>
    ${flt ? `<div class="fltbar"><span class="pill ${flt === "out" ? "rejected" : "pending"}">${esc(t(flt === "out" ? "stKOut" : "stKLow"))}</span><button type="button" class="linkbtn" data-act="st-flt" data-v="">${esc(t("stShowAll"))}</button></div>` : ""}</section>
    ${!S.products.length ? emptyBox("products", t("eProdT"), t("stNoProducts"), `<button type="button" class="btn primary" data-act="tab" data-k="products">${esc(t("products"))} →</button>`) : !all.length ? emptyBox("stock", t("eStockT"), t("stEmpty"), `<button type="button" class="btn primary" data-act="st-new">${esc(t("stNew"))}</button>`) : !rows.length ? emptyBox("search", t("eNoMatchT"), t("stNoMatch")) : `
    <div class="sttable-wrap st-desk"><table class="sttable num">
      <thead><tr>${hasRef ? `<th>${esc(t("stRef"))}</th>` : ""}${hasFam ? `<th>${esc(t("stFamily"))}</th>` : ""}<th>${esc(t("stArticle"))}</th>${hasA ? `<th>${esc(hdrA)}</th>` : ""}${hasB ? `<th>${esc(hdrB)}</th>` : ""}
        <th>${esc(t("stIn"))}</th><th>${esc(t("stSold"))}</th><th>${esc(t("stRes"))}</th><th>${esc(t("stLost"))}</th><th title="${esc(t("stPhysHint"))}">${esc(t("stPhys"))}</th><th>${esc(t("stAvail"))}</th><th>${esc(t("stAlertS"))}</th><th></th></tr></thead>
      <tbody>${rows.map(r => { const n = nums(r); return `<tr class="${stLevel(r)}">
        ${hasRef ? `<td>${esc(r.ref)}</td>` : ""}${hasFam ? `<td>${esc(r.family)}</td>` : ""}<td><b>${esc(prodName(r.product_id))}</b></td>${hasA ? `<td>${esc(r.color)}</td>` : ""}${hasB ? `<td>${esc(r.size)}</td>` : ""}
        <td>${r.qty_in}${+r.qty_adj ? ` <small class="adj" title="${esc(t("stAdjCol"))}">${r.qty_adj > 0 ? "+" : "−"}${Math.abs(r.qty_adj)}</small>` : ""}</td><td>${r.qty_sold}</td><td>${r.qty_reserved}</td><td>${+r.qty_lost ? `<span class="lost">${r.qty_lost}</span>` : "0"}</td>
        <td class="ph">${n.ph}</td><td class="av"><b>${n.a}</b></td><td class="muted">≤ ${stAlert(r)}</td>
        <td class="acts">${acts(r)}</td></tr>`; }).join("")}</tbody>
    </table></div>
    <div class="stcards st-mob">${rows.map(r => { const n = nums(r), p = S.products.find(x => x.id === r.product_id); return `<article class="stcard ${stLevel(r)}">
      <div class="sthead"><div><b>${esc(prodName(r.product_id))}</b>${varLbl(r) ? `<div class="var">${esc(varLbl(r))}</div>` : ""}${r.ref || r.family ? `<small class="muted">${esc([r.ref, r.family].filter(Boolean).join(" · "))}</small>` : ""}</div>
        <div class="big"><span class="n num">${n.a}</span><span class="l">${esc(t("stAvailS"))}</span></div></div>
      <div class="stnums num"><span><small>${esc(t("stPhys"))}</small><b>${n.ph}</b></span><span><small>${esc(t("stRes"))}</small><b>${r.qty_reserved}</b></span><span><small>${esc(t("stSoldS"))}</small><b>${r.qty_sold}</b></span><span><small>${esc(t("stInS"))}</small><b>${r.qty_in}</b></span>${+r.qty_lost ? `<span><small>${esc(t("stLost"))}</small><b class="lost">${r.qty_lost}</b></span>` : ""}</div>
      <div class="stfoot"><small class="muted">${esc(t("stAlertS"))} ≤ <span class="num">${stAlert(r)}</span>${p && +p.price ? ` · ${esc(t("price"))} <span class="num">${money(p.price)}</span>` : ""}</small><span class="spacer"></span>${acts(r)}</div></article>`; }).join("")}</div>`}`;
}

/* ---- ajustement avec motif */
const ADJ_KINDS = [["purchase", "+", "mvPurchase"], ["return", "+", "mvReturn"], ["loss", "−", "mvLoss"], ["count", "=", "mvCount"]];
function openAdjust(id, kind) {
  const r = S.stock.find(x => x.id === id); if (!r) return;
  SA = {id, kind:kind || "purchase", qty:kind === "count" ? String(Math.max(0, stPhys(r))) : "", note:"", err:"", busy:false};
  renderAdjust();
}
function renderAdjust() {
  const r = S.stock.find(x => x.id === SA.id); if (!r) return closeModal();
  const ph = stPhys(r), q = Math.floor(+SA.qty || 0), k = SA.kind;
  let after = ph, prev = "";
  if (SA.qty !== "") {
    if (k === "purchase" || k === "return") after = ph + q; else if (k === "loss") after = ph - q; else after = q;
    const d = after - ph;
    prev = `<div class="adjprev num"><span>${esc(t("stPhys"))} : <bdi dir="ltr"><b>${ph}</b> → <b>${after}</b></bdi></span><span class="d ${d > 0 ? "pos" : d < 0 ? "neg" : ""}">${d > 0 ? "+" : d < 0 ? "−" : "±"}${Math.abs(d)}</span>
      <span>${esc(t("stAvail"))} : <b>${Math.max(0, after - (+r.qty_reserved || 0))}</b></span></div>`;
  }
  const qLbl = k === "count" ? t("adjCounted") : k === "purchase" ? t("adjQtyIn") : k === "return" ? t("adjQtyRet") : t("adjQtyLoss");
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="adjform" novalidate>
    <h2>${esc(t("stAdj"))} · ${esc(prodName(r.product_id))}</h2>
    <p class="muted">${varLbl(r) ? esc(varLbl(r)) + " — " : ""}${esc(t("stPhys"))} : <b class="num">${ph}</b> · ${esc(t("stRes"))} : <b class="num">${r.qty_reserved}</b> · ${esc(t("stAvail"))} : <b class="num">${stAvail(r)}</b></p>
    <div class="field"><span class="lbl">${esc(t("adjWhy"))}</span><div class="adjkinds">${ADJ_KINDS.map(([v, s, l]) =>
      `<button type="button" data-act="adj-kind" data-v="${v}" aria-pressed="${k === v}" class="${v}"><b>${s}</b> ${esc(t(l))}</button>`).join("")}</div></div>
    <small class="hint">${esc(t({purchase:"adjHPurchase", return:"adjHReturn", loss:"adjHLoss", count:"adjHCount"}[k]))}</small>
    <div class="field"><label for="aq">${esc(qLbl)}</label><input id="aq" type="number" min="${k === "count" ? 0 : 1}" step="1" inputmode="numeric" class="num" value="${esc(SA.qty)}"></div>
    <div id="adjprev">${prev}</div>
    <div class="field"><label for="an">${esc(t("adjNote"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="an" value="${esc(SA.note)}" maxlength="200" placeholder="${esc(t({purchase:"adjNPurchase", return:"adjNReturn", loss:"adjNLoss", count:"adjNCount"}[k]))}"></div>
    ${SA.err ? `<div class="err">${esc(SA.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost sm" data-act="st-hist" data-id="${r.id}">${esc(t("stHistItem"))}</button><span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><button type="submit" class="btn primary" ${SA.busy ? "disabled" : ""}>${esc(t("save"))}</button></div>
  </form></div>`;
  const f = $("adjform");
  f.addEventListener("input", e => { if (e.target.id === "aq") { SA.qty = e.target.value; const pos = e.target.selectionStart; renderAdjust(); const el = $("aq"); el.focus(); try { el.setSelectionRange(pos, pos); } catch (x) {} } if (e.target.id === "an") SA.note = e.target.value; });
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (SA.busy) return;
    const n = Math.floor(+SA.qty), min = k === "count" ? 0 : 1;
    const max = k === "return" ? +r.qty_sold : k === "loss" ? ph : 100000;
    if (SA.qty === "" || !(n >= min)) { SA.err = t("adjErrQty"); renderAdjust(); return; }
    if (n > max) { SA.err = k === "return" ? t("adjErrRet") + " " + r.qty_sold : t("adjErrLoss") + " " + ph; renderAdjust(); return; }
    SA.busy = true; SA.err = ""; renderAdjust();
    const res = await sb.rpc("stock_adjust", {p_item:r.id, p_kind:k, p_qty:n, p_note:SA.note.trim()});
    if (res.error) { console.error(res.error); SA.busy = false; SA.err = /bad_qty/.test(res.error.message || "") ? t("adjErrQty") : t("err") + " [" + (res.error.message || "") + "]"; renderAdjust(); return; }
    if (res.data) upsertLocal(S.stock, Array.isArray(res.data) ? res.data[0] : res.data);
    S.moves = null; closeModal(); SA = null; toast(t("stSaved")); render();
  });
  if (!SA.qty) $("aq").focus();
}

/* ---- historique des mouvements */
async function loadMoves() {
  S.moves = {loading:true};
  const r = await sb.from("stock_moves").select("*").eq("seller_id", S.shopId).order("created_at", {ascending:false}).limit(1000);
  S.moves = r.error ? {err:true, rows:[]} : {rows:(r.data || []).slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)) || (b.id - a.id))};
  if (S.tab === "stock" && S.stView === "moves") render();
}
function mvReason(m) {
  if (m.kind === "order") {
    const st = m.status === "pending" ? "mvReserved" : m.status === "shipping" || m.status === "delivered" ? "mvSold" : m.status === "deleted" ? "mvOrderDel" : "mvBack";
    return `${t("mvOrder")} #${m.order_no || "?"} · ${t(st)}`;
  }
  return t({initial:"mvInitial", purchase:"mvPurchase", return:"mvReturn", loss:"mvLoss", count:"mvCount", edit:"mvEdit", delete:"mvDelete"}[m.kind] || "mvEdit");
}
const mvWho = m => m.by_email ? m.by_email.split("@")[0] : t(m.kind === "order" ? "mvAuto" : "mvSystem");
const sgn = n => n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0";
function renderMoves(seg) {
  const q = (S.stq || "").toLowerCase(), kf = S.mvKind || "";
  $("toolbar").innerHTML = `${seg}<input class="search" id="stq" type="search" placeholder="${esc(t("mvSearch"))}" value="${esc(S.stq || "")}">
    <select id="mvk" class="catpick" aria-label="${esc(t("adjWhy"))}"><option value="">${esc(t("mvAll"))}</option>${["order", "purchase", "return", "loss", "count", "initial", "edit", "delete"].map(k => `<option value="${k}" ${kf === k ? "selected" : ""}>${esc(t({order:"mvOrders", purchase:"mvPurchase", return:"mvReturn", loss:"mvLoss", count:"mvCount", initial:"mvInitial", edit:"mvEdit", delete:"mvDelete"}[k]))}</option>`).join("")}</select>
    <span class="spacer"></span><button class="btn" data-act="mv-csv">${esc(t("stExport"))}</button>`;
  $("stq").addEventListener("input", e => { S.stq = e.target.value; const pos = e.target.selectionStart; renderStock(); const el = $("stq"); el.focus(); try { el.setSelectionRange(pos, pos); } catch (x) {} });
  $("mvk").addEventListener("change", e => { S.mvKind = e.target.value; renderStock(); });
  if (!S.moves) { loadMoves(); }
  if (!S.moves || S.moves.loading) { $("list").innerHTML = skel(); return; }
  const item = S.mvItem ? S.stock.find(x => x.id === S.mvItem) : null;
  const rows = S.moves.rows.filter(m => (!kf || m.kind === kf) && (!S.mvItem || m.item_id === S.mvItem) &&
    (!q || [m.label, mvReason(m), m.note, m.by_email, m.order_no ? "#" + m.order_no : ""].join(" ").toLowerCase().includes(q)));
  const when = d => new Date(d).toLocaleString(LOCALE[lang], {day:"2-digit", month:"2-digit", year:"2-digit", hour:"2-digit", minute:"2-digit"});
  const ord = m => m.order_no ? `<button type="button" class="linkbtn num" data-act="mv-order" data-v="${m.order_no}">#${m.order_no}</button>` : "";
  const d = n => `<span class="d ${n > 0 ? "pos" : n < 0 ? "neg" : ""}">${sgn(n)}</span>`;
  const main = m => m.d_phys ? m.d_phys : m.d_avail;
  $("list").innerHTML = `${item ? `<div class="fltbar card"><span>${esc(t("stHistItem"))} : <b>${esc(prodName(item.product_id))}</b> ${esc(varLbl(item))}</span><button type="button" class="linkbtn" data-act="mv-item" data-id="">${esc(t("stShowAll"))}</button></div>` : ""}
    <small class="hint mvhint">${esc(t("mvHint"))}</small>
    ${S.moves.err ? `<div class="banner warn">${esc(t("mvNoTable"))}</div>` : !rows.length ? emptyBox("stock", t("eMovesT"), t("mvEmpty")) : `
    <div class="sttable-wrap st-desk"><table class="sttable mvtable">
      <thead><tr><th>${esc(t("mvDate"))}</th><th>${esc(t("stArticle"))}</th><th>${esc(t("stPhys"))} ±</th><th>${esc(t("stAvail"))} ±</th><th>${esc(t("mvAfter"))}</th><th>${esc(t("mvWhy"))}</th><th>${esc(t("mvBy"))}</th><th>${esc(t("mvOrder"))}</th></tr></thead>
      <tbody>${rows.slice(0, 500).map(m => `<tr><td class="num">${esc(when(m.created_at))}</td><td><b>${esc(m.label)}</b></td><td class="num">${d(m.d_phys)}</td><td class="num">${d(m.d_avail)}</td><td class="num">${m.phys_after ?? ""}</td>
        <td><span class="mvk ${m.kind}">${esc(mvReason(m))}</span>${m.note ? `<small class="muted mvnote">${esc(m.note)}</small>` : ""}</td><td>${esc(mvWho(m))}</td><td>${ord(m)}</td></tr>`).join("")}</tbody></table></div>
    <div class="mvcards st-mob">${rows.slice(0, 300).map(m => `<article class="mvcard"><div class="mvl"><b>${esc(m.label)}</b><span class="mvk ${m.kind}">${esc(mvReason(m))}</span>${m.note ? `<small class="muted">${esc(m.note)}</small>` : ""}
        <small class="muted num">${esc(when(m.created_at))} · ${esc(mvWho(m))}${m.order_no ? " · " : ""}${ord(m)}</small></div>
      <div class="mvr num">${d(main(m))}<small class="muted">${esc(t(m.d_phys ? "stPhys" : "stAvail"))}${m.phys_after != null ? ` → ${m.phys_after}` : ""}</small></div></article>`).join("")}</div>`}`;
}
function exportMovesCsv() {
  const rows = ((S.moves && S.moves.rows) || []).filter(m => !S.mvItem || m.item_id === S.mvItem);
  const head = [t("mvDate"), t("stArticle"), t("stPhys") + " ±", t("stAvail") + " ±", t("mvAfter"), t("mvWhy"), t("adjNote"), t("mvBy"), t("mvOrder")];
  const body = rows.map(m => [new Date(m.created_at).toLocaleString("fr-FR"), m.label, m.d_phys, m.d_avail, m.phys_after ?? "", mvReason(m), m.note, mvWho(m), m.order_no || ""]);
  downloadCsv([head].concat(body), "daftar-mouvements-stock-");
}
function downloadCsv(rows, prefix) {
  const csv = "﻿" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
  a.download = prefix + new Date().toISOString().slice(0, 10) + ".csv"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---- ajout / modification d'une ligne */
function openStockForm(id) {
  const r = id ? S.stock.find(x => x.id === id) : null;
  const pp = S.products.find(p => p.id === (r ? r.product_id : (S.products[0] || {}).id)) || {};
  SF = r ? {la:pp.label_a || "", lb:pp.label_b || "", id:r.id, product_id:r.product_id, ref:r.ref, family:r.family, colors:r.color, sizes:r.size, qty:String(r.qty_in), alert:String(stAlert(r)), err:"", confirm:false}
         : {la:pp.label_a || "", lb:pp.label_b || "", id:null, product_id:(S.products[0] || {}).id || "", ref:"", family:"", colors:"", sizes:"", qty:"", alert:"3", err:"", confirm:false};
  renderStockForm();
}
function renderStockForm() {
  const ed = !!SF.id, r = ed ? S.stock.find(x => x.id === SF.id) : null;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="stform" novalidate>
    <h2>${esc(ed ? t("stEdit") : t("stNew"))}</h2>
    <div class="field"><label for="sf-p">${esc(t("stProduct"))}</label><select id="sf-p" ${ed ? "disabled" : ""}>${S.products.map(p => `<option value="${p.id}" ${SF.product_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></div>
    <div class="grid2"><div class="field"><label for="sf-ref">${esc(t("stRef"))}</label><input id="sf-ref" value="${esc(SF.ref)}" maxlength="40" dir="ltr"></div>
      <div class="field"><label for="sf-fam">${esc(t("stFamily"))}</label><input id="sf-fam" value="${esc(SF.family)}" maxlength="60"></div></div>
    <div class="grid2 stlabs"><div class="field"><label for="sf-la">${esc(t("stLabA"))}</label><input id="sf-la" list="dl-la" value="${esc(SF.la)}" placeholder="${esc(t("stLabAPh"))}" maxlength="30">
        <datalist id="dl-la"><option value="${esc(t("stColor"))}">${(lang === "ar" ? ["النكهة", "الطعم", "العطر", "الموديل", "النوع"] : lang === "fr" ? ["Goût", "Parfum", "Modèle", "Type"] : ["Flavour", "Scent", "Model", "Type"]).map(v => `<option value="${esc(v)}">`).join("")}</datalist></div>
      <div class="field"><label for="sf-lb">${esc(t("stLabB"))}</label><input id="sf-lb" list="dl-lb" value="${esc(SF.lb)}" placeholder="${esc(t("stLabBPh"))}" maxlength="30">
        <datalist id="dl-lb"><option value="${esc(t("stSize"))}">${(lang === "ar" ? ["الحجم", "الوزن", "عدد الأشخاص"] : lang === "fr" ? ["Poids", "Volume", "Pointure", "Nombre de parts"] : ["Weight", "Volume", "Servings"]).map(v => `<option value="${esc(v)}">`).join("")}</datalist></div></div>
    <small class="hint">${esc(t("stLabHint"))}</small>
    <div class="grid2"><div class="field"><label for="sf-c">${esc(SF.la || t("stColor"))}</label><input id="sf-c" value="${esc(SF.colors)}"></div>
      <div class="field"><label for="sf-s">${esc(SF.lb || t("stSize"))}</label><input id="sf-s" value="${esc(SF.sizes)}"></div></div>
    ${ed ? "" : `<small class="hint">${esc(t("stValsHint"))}</small>`}
    <div class="grid2">${ed ? `<div class="field"><span class="lbl">${esc(t("stPhys"))}</span><div class="ro num"><b>${stPhys(r)}</b> <button type="button" class="linkbtn" data-act="st-adj" data-id="${r.id}">${esc(t("stAdj"))} →</button></div></div>`
      : `<div class="field"><label for="sf-q">${esc(t("stQtyEach"))}</label><input id="sf-q" type="number" min="0" step="1" inputmode="numeric" class="num" value="${esc(SF.qty)}"></div>`}
      <div class="field"><label for="sf-al">${esc(t("stAlertLbl"))}</label><input id="sf-al" type="number" min="0" max="9999" step="1" inputmode="numeric" class="num" value="${esc(SF.alert)}"></div></div>
    <small class="hint">${esc(t(ed ? "stEditQtyHint" : "stAlertHint"))}</small>
    ${SF.err ? `<div class="err">${esc(SF.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0">
      ${ed ? (SF.confirm ? `<span class="confirm">${esc(t("stDelQ"))} <button type="button" class="btn danger" data-act="st-del-yes">${esc(t("yes"))}</button><button type="button" class="btn ghost" data-act="st-del-no">${esc(t("no"))}</button></span>` : `<button type="button" class="btn ghost" data-act="st-del">${esc(t("stDel"))}</button>`) : ""}
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><button type="submit" class="btn primary">${esc(t("save"))}</button></div>
  </form></div>`;
  const f = $("stform");
  f.addEventListener("input", e => { const m = {"sf-p":"product_id","sf-ref":"ref","sf-fam":"family","sf-c":"colors","sf-s":"sizes","sf-q":"qty","sf-la":"la","sf-lb":"lb","sf-al":"alert"}[e.target.id]; if (m) SF[m] = e.target.value;
    if (e.target.id === "sf-la") f.querySelector('label[for="sf-c"]').textContent = SF.la || t("stColor");
    if (e.target.id === "sf-lb") f.querySelector('label[for="sf-s"]').textContent = SF.lb || t("stSize"); });
  f.addEventListener("change", e => { if (e.target.id === "sf-p") { SF.product_id = e.target.value; const p2 = S.products.find(p => p.id === SF.product_id) || {}; SF.la = p2.label_a || ""; SF.lb = p2.label_b || ""; renderStockForm(); } });
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const split = v => [...new Set(String(v || "").split(/[,،;\n]+/).map(x => x.trim()).filter(Boolean))];
    const qty = Math.max(0, Math.floor(+SF.qty || 0)), alert = Math.min(9999, Math.max(0, Math.floor(SF.alert === "" ? 3 : +SF.alert || 0)));
    try {
      const pr = S.products.find(p => p.id === SF.product_id);
      if (pr && ((pr.label_a || "") !== SF.la.trim() || (pr.label_b || "") !== SF.lb.trim())) {
        const u = await sb.from("products").update({label_a:SF.la.trim(), label_b:SF.lb.trim()}).eq("id", pr.id).select().single();
        if (!u.error && u.data) upsertLocal(S.products, u.data); }
      if (SF.id) {
        const row = must(await sb.from("stock_items").update({ref:SF.ref.trim(), family:SF.family.trim(), color:String(SF.colors).trim(), size:String(SF.sizes).trim(), alert_at:alert}).eq("id", SF.id).select().single());
        upsertLocal(S.stock, row);
      } else {
        if (!SF.product_id) { SF.err = t("stNoProducts"); renderStockForm(); return; }
        const cs = split(SF.colors), ss = split(SF.sizes), rows = [];
        (cs.length ? cs : [""]).forEach(c => (ss.length ? ss : [""]).forEach((z, i) => rows.push({product_id:SF.product_id, ref:SF.ref.trim(), family:SF.family.trim(), color:c, size:z, sort:i, qty_in:qty, alert_at:alert})));
        const r = await sb.from("stock_items").insert(rows).select();
        if (r.error) { if (r.error.code === "23505") { SF.err = t("stDup"); renderStockForm(); return; } throw r.error; }
        S.stock = S.stock.concat(r.data || []);
      }
      S.moves = null; closeModal(); SF = null; toast(t("stSaved")); render();
    } catch (err) { console.error(err); SF.err = t("err") + " [" + (err.message || err) + "]"; renderStockForm(); }
  });
}
function exportStockCsv() {
  const head = [t("stRef"), t("stFamily"), t("stArticle"), t("stLabA"), t("stLabB"), t("stIn"), t("stAdjCol"), t("stSold"), t("stRes"), t("stLost"), t("stPhys"), t("stAvail"), t("stAlertS"), t("costLbl"), t("stKVal"), t("price"), t("stKSale")];
  const rows = (S.stock || []).map(r => { const p = S.products.find(x => x.id === r.product_id) || {}, ph = Math.max(0, stPhys(r)), c = p.cost_price != null && String(p.cost_price) !== "" ? +p.cost_price : null;
    return [r.ref, r.family, prodName(r.product_id), r.color, r.size, r.qty_in, r.qty_adj || 0, r.qty_sold, r.qty_reserved, r.qty_lost || 0, stPhys(r), stAvail(r), stAlert(r),
      c == null ? "" : String(c).replace(".", ","), c == null ? "" : (ph * c).toFixed(3).replace(".", ","), String(+p.price || 0).replace(".", ","), (ph * (+p.price || 0)).toFixed(3).replace(".", ",")]; });
  downloadCsv([head].concat(rows), "daftar-stock-");
}

/* ------------------------------------------------------------------ admin */
function adminStatus(r, today, grace) {
  if (!r.active) return ["rejected", "stSuspended", "susp"];
  if (!r.approved) return ["pending", "stToApprove", "approve"];
  const end = r.paid_until || today;
  if (end < today) return addDays(end, grace) >= today ? ["pending", "stGrace", "late"] : ["rejected", "stLate", "late"];
  return +r.paid_total > 0 ? ["delivered", "stActive", "paying"] : ["shipping", "stTrial", "trial"];
}
function renderAdmin() {
  $("toolbar").innerHTML = "";
  if (!S.admin.loaded) { $("list").innerHTML = skel(); loadAdmin(); return; }
  const A = S.settings, rows = S.admin.rows, today = isoDay(new Date()), grace = +(A.grace_days ?? 3);
  const view = S.admin.view || "dash";
  const shopOf = id => { const r = rows.find(x => x.seller_id === id); return r ? (r.shop_name || r.email || t("unnamed")) : t("unnamed"); };
  const pays = S.admin.pays, pend = pays.filter(p => p.status === "pending");
  const payRow = p => `<div class="payrow">
      <div class="who"><strong class="num">${money(p.amount)} ${esc(t("cur"))} · ${esc(p.months || 1)} ${esc(t("monthsN"))}</strong><small>${esc(shopOf(p.seller_id))} · ${esc(fmtShort(p.created_at))}${p.ref ? ` · <span dir="ltr">${esc(p.ref)}</span>` : ""}</small></div>
      <span class="pill ${payCls(p)}">${esc(t(payKey(p)))}</span>
      ${p.status !== "confirmed" ? `<button type="button" class="btn primary" data-act="pay-set" data-id="${p.id}" data-v="confirmed">${esc(t("confirm"))}</button>` : ""}
      ${p.status !== "rejected" ? `<button type="button" class="btn ghost" data-act="pay-set" data-id="${p.id}" data-v="rejected">${esc(t("reject"))}</button>` : ""}</div>`;
  const st = rows.map(r => ({r, s:adminStatus(r, today, grace)}));
  const count = k => st.filter(x => x.s[2] === k).length;
  const month = today.slice(0, 7);
  const conf = pays.filter(p => p.status === "confirmed");
  const monthRev = conf.filter(p => String(p.checked_at || p.created_at).slice(0, 7) === month).reduce((a, p) => a + +p.amount, 0);
  const totalRev = conf.reduce((a, p) => a + +p.amount, 0);
  const wNew = (S.admin.wait || []).filter(w => w.status === "new").length;
  const nav = `<div class="subnav">${[["dash","aDash"],["sellers","aSellers"],["pays","aPays"],["wait","aWait"],["settings","aSettings"]].map(([k, l]) =>
    `<button type="button" class="chip" data-act="admin-view" data-v="${k}" aria-pressed="${view === k}">${esc(t(l))}${k === "pays" && pend.length ? ` <b class="num">(${pend.length})</b>` : ""}${k === "wait" && wNew ? ` <b class="num">(${wNew})</b>` : ""}${k === "sellers" && count("approve") ? ` <b class="num">(${count("approve")})</b>` : ""}</button>`).join("")}</div>`;
  const tile = (n, l, cls, go) => `<button type="button" class="kpi ${cls || ""}" ${go ? `data-act="admin-go" data-v="${go}"` : "disabled"}><span class="n num">${n}</span><span class="l">${esc(t(l))}</span></button>`;
  const sellerCard = ({r, s:sx}) => { const open = S.admin.open === r.seller_id; const my = pays.filter(p => p.seller_id === r.seller_id); return `<article class="sellerrow">
      <div class="card-h"><div class="who"><strong>${esc(r.shop_name || t("unnamed"))}</strong><small dir="ltr" style="text-align:start">${esc(r.email || "")}${r.whatsapp ? " · " + esc(r.whatsapp) : ""}</small></div>
        <span class="pill ${sx[0]}">${esc(t(sx[1]))}</span></div>
      <div class="meta"><span>${esc(t("paidUntil"))} : <b>${esc(fmtDay(r.paid_until))}</b></span>
        <span><b class="num">${esc(r.orders_30d)}</b> ${esc(t("orders30"))}</span>
        <span>${esc(t("lastLogin"))} : <b>${r.last_sign_in_at ? esc(fmtShort(r.last_sign_in_at)) : esc(t("never"))}</b></span>
        ${+r.pending_amount ? `<span class="pill pending">${esc(t("pendingPay"))} : ${money(r.pending_amount)}</span>` : ""}</div>
      ${r.dup ? `<div class="meta err">${esc(t("dupWarn"))} : <b>${esc(r.dup)}</b></div>` : ""}
      ${open ? `<div class="ledger num">
        <div><span>${esc(t("joined"))}</span><b>${esc(fmtShort(r.created_at))}</b></div>
        <div><span>${esc(t("lastOrder"))}</span><b>${r.last_order_at ? esc(fmtShort(r.last_order_at)) : "—"}</b></div>
        <div><span>${esc(t("ordersTotal"))}</span><b>${esc(r.orders_total)}</b></div>
        <div><span>${esc(t("sales30"))}</span><b>${money(r.sales_30d)} ${esc(t("cur"))}</b></div>
        <div><span>${esc(t("productsN"))} · ${esc(t("customersN"))} · ${esc(t("driversN"))}</span><b>${esc(r.products_count)} · ${esc(r.customers_count)} · ${esc(r.drivers_count)}</b></div>
        <div><span>Instagram · CliQ</span><b dir="ltr">${esc(r.instagram || "—")} · ${esc(r.cliq || "—")}</b></div>
        <div class="rest"><span>${esc(t("totalPaid"))} (${esc(r.payments_count)})</span><b>${money(r.paid_total)} ${esc(t("cur"))}</b></div></div>
        ${my.length ? `<div class="list">${my.map(payRow).join("")}</div>` : `<div class="muted">${esc(t("noPayments"))}</div>`}` : ""}
      <div class="actions">
        <button class="btn" data-act="admin-open" data-id="${r.seller_id}">${esc(t(open ? "hide2" : "details"))}</button>
        ${!r.approved ? `<button class="btn primary" data-act="seller-set" data-id="${r.seller_id}" data-f="approve">${esc(t("approve"))}</button>` : ""}
        ${r.active ? `<button class="btn ghost" data-act="seller-set" data-id="${r.seller_id}" data-f="suspend">${esc(t("suspend"))}</button>` : `<button class="btn primary" data-act="seller-set" data-id="${r.seller_id}" data-f="reactivate">${esc(t("reactivate"))}</button>`}
        <button class="btn ghost" data-act="seller-set" data-id="${r.seller_id}" data-f="month">${esc(t("addMonth"))}</button>
        <button class="btn danger" data-act="seller-del" data-id="${r.seller_id}">${esc(t("delSeller"))}</button>
        <span class="spacer"></span>
        ${r.slug ? `<a class="btn" href="${esc(shopUrl(r.slug))}" target="_blank" rel="noopener">${esc(t("openShop"))} ↗</a>` : ""}</div>
      ${S.admin.del === r.seller_id ? `<div class="confirm">⚠️ <b>${esc(r.shop_name || r.email || "")}</b> — ${esc(t("delSellerQ"))}
        <div class="actions"><button class="btn danger" data-act="seller-del-yes" data-id="${r.seller_id}">${esc(t("delSellerYes"))}</button><button class="btn ghost" data-act="seller-del-no">${esc(t("no"))}</button></div></div>` : ""}</article>`; };
  let body = "";
  if (view === "dash") {
    const soon = st.filter(x => ["paying","trial"].includes(x.s[2]) && x.r.paid_until && x.r.paid_until <= addDays(today, 7));
    const late = st.filter(x => x.s[2] === "late");
    body = `<div class="kpis">
        ${tile(rows.length, "kTotal", "", "all")}${tile(count("paying"), "kPaying", "ok", "paying")}${tile(count("trial"), "kTrial", "info", "trial")}
        ${tile(count("approve"), "kToApprove", "warn", "approve")}${tile(count("late"), "kLate", "bad", "late")}${tile(count("susp"), "kSusp", "", "susp")}</div>
      <div class="kpis money">
        ${tile(money(monthRev), "kMonthRev", "ok")}${tile(money(totalRev), "kTotalRev", "")}
        ${tile(money(count("paying") * (+A.price || 0)), "kMrr", "info")}${tile(money(pend.reduce((a, p) => a + +p.amount, 0)), "kPending", pend.length ? "warn" : "", pend.length ? "pays" : "")}</div>
      <section class="card"><h3 class="sec">${esc(t("endingSoon"))}</h3>${soon.length ? `<div class="list">${soon.map(sellerCard).join("")}</div>` : `<div class="muted">${esc(t("nothingSoon"))}</div>`}</section>
      <section class="card"><h3 class="sec">${esc(t("lateList"))}</h3>${late.length ? `<div class="list">${late.map(sellerCard).join("")}</div>` : `<div class="muted">${esc(t("noneLate"))}</div>`}</section>`;
  } else if (view === "sellers") {
    const f = S.admin.filter || "all", q = (S.admin.q || "").toLowerCase();
    const list = st.filter(x => (f === "all" || x.s[2] === f) && (!q || [x.r.shop_name, x.r.email, x.r.whatsapp, x.r.instagram, x.r.slug].join(" ").toLowerCase().includes(q)));
    body = `<div class="toolbar"><input class="search" id="aq" type="search" placeholder="${esc(t("search"))}" value="${esc(S.admin.q || "")}">
        ${[["all","allSt"],["paying","stActive"],["trial","stTrial"],["approve","stToApprove"],["late","stLate"],["susp","stSuspended"]].map(([k, l]) =>
          `<button class="chip" type="button" data-act="admin-filter" data-v="${k}" aria-pressed="${f === k}">${esc(t(l))} <span class="num">${k === "all" ? rows.length : count(k)}</span></button>`).join("")}
        <button class="btn" type="button" data-act="admin-csv">${esc(t("exportCsv"))}</button></div>
      ${list.length ? `<div class="list">${list.map(sellerCard).join("")}</div>` : `<div class="empty">${esc(t("noSellers"))}</div>`}`;
  } else if (view === "wait") {
    const W = S.admin.wait;
    const card = w => { const wa = waNumber(w.phone), msg = (w.lang === "fr" ? "Bonjour " : w.lang === "en" ? "Hello " : "مرحباً ") + (w.owner_name || "") + " 👋 — Daftar Matjari";
      return `<article class="sellerrow wlrow ${w.status}"><div class="card-h"><div class="who"><strong>${esc(w.biz_name)}</strong>
          <small>${esc(t("act_" + w.activity))}${w.city ? " · " + esc(w.city) : ""}${+w.branches > 1 ? " · " + w.branches + " " + esc(t("wlBranchesS")) : ""} · ${esc(fmtShort(w.created_at))}</small></div>
        <span class="pill ${w.status === "new" ? "pending" : w.status === "converted" ? "delivered" : w.status === "refused" ? "rejected" : "shipping"}">${esc(t("wl_" + w.status))}</span></div>
        <div class="meta">${w.owner_name ? `<span>${esc(w.owner_name)}</span>` : ""}<span dir="ltr" class="num">${esc(w.phone)}</span>${w.email ? `<span dir="ltr">${esc(w.email)}</span>` : ""}<span>${esc(t("langLbl"))} : ${esc(String(w.lang).toUpperCase())}</span></div>
        ${w.note ? `<div class="meta">${esc(w.note)}</div>` : ""}
        ${S.admin.wdel === w.id ? `<div class="confirm">${esc(t("wlDelQ"))} <button class="btn danger" data-act="wl-del-yes" data-id="${w.id}">${esc(t("yes"))}</button><button class="btn ghost" data-act="wl-del-no">${esc(t("no"))}</button></div>`
        : `<div class="actions">${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("wa", 17)}WhatsApp</a>` : ""}
          ${w.status !== "contacted" ? `<button class="btn" data-act="wl-set" data-id="${w.id}" data-v="contacted">${esc(t("wl_contacted"))}</button>` : ""}
          ${w.status !== "converted" ? `<button class="btn" data-act="wl-set" data-id="${w.id}" data-v="converted">${esc(t("wl_converted"))}</button>` : ""}
          <span class="spacer"></span><button class="btn ghost" data-act="wl-del" data-id="${w.id}">${ico("trash", 16)}</button></div>`}</article>`; };
    body = W == null ? `<div class="banner warn">${esc(t("wlNoTable"))}</div>`
      : `<section class="card"><h3 class="sec">${esc(t("aWait"))} <span class="count num">${W.length}</span></h3><p class="hint">${esc(t("wlAdminHint"))}</p>
        <div class="kpis">${["new", "contacted", "converted"].map(k => `<div class="kpi ${k === "new" ? "warn" : k === "converted" ? "ok" : "info"}"><span class="n num">${W.filter(w => w.status === k).length}</span><span class="l">${esc(t("wl_" + k))}</span></div>`).join("")}</div>
        ${W.length ? `<button class="btn" data-act="wl-csv">${esc(t("exportCsv"))}</button>` : ""}</section>
        ${W.length ? `<div class="list">${W.map(card).join("")}</div>` : emptyBox("stock", t("wlEmpty"), "")}`;
  } else if (view === "pays") {
    body = `${pend.length ? `<section class="card"><h3 class="sec">${esc(t("pendingPay"))} <span class="count num">${pend.length}</span></h3><p class="hint">${esc(t("checkBank"))}</p><div class="list">${pend.map(payRow).join("")}</div></section>` : ""}
      <section class="card"><h3 class="sec">${esc(t("paysAll"))}</h3>${pays.filter(p => p.status !== "pending").length ? `<div class="list">${pays.filter(p => p.status !== "pending").map(payRow).join("")}</div>` : `<div class="muted">${esc(t("noPayments"))}</div>`}</section>`;
  } else {
    const bankOpts = BANKS.map(b => `<option value="${esc(b)}" ${A.bank === b ? "selected" : ""}>${esc(b)}</option>`).join("");
    body = `<section class="card"><h3 class="sec">${esc(t("subSettings"))} · ${esc(t("recvSec"))}</h3>
    <form id="adform" class="pform" novalidate>
      <div class="grid3">
        <div class="field"><label for="ad-price">${esc(t("priceLbl"))}</label><input id="ad-price" type="number" min="0" step="0.5" class="num" value="${esc(A.price ?? 5)}"></div>
        <div class="field"><label for="ad-trial">${esc(t("trialLbl"))}</label><input id="ad-trial" type="number" min="0" max="365" step="1" class="num" value="${esc(A.trial_days ?? 30)}"></div>
        <div class="field"><label for="ad-grace">${esc(t("graceLbl"))}</label><input id="ad-grace" type="number" min="0" max="60" step="1" class="num" value="${esc(A.grace_days ?? 3)}"></div></div>
      <div class="field"><label for="ad-bank">${esc(t("bank"))}</label><select id="ad-bank"><option value="">${esc(t("chooseBank"))}</option>${bankOpts}</select></div>
      <div class="field"><label for="ad-holder">${esc(t("holder"))}</label><input id="ad-holder" value="${esc(A.holder)}" autocomplete="name"></div>
      <div class="field"><label for="ad-iban">${esc(t("iban"))}</label><input id="ad-iban" dir="ltr" class="iban" placeholder="JO00 XXXX 0000 0000 0000 0000 0000 00" value="${esc(fmtIban(A.iban))}" autocomplete="off"><small class="hint">${esc(t("ibanHint"))}</small></div>
      <div class="field"><label for="ad-cliq">${esc(t("adminCliq"))}</label><input id="ad-cliq" dir="ltr" value="${esc(A.cliq)}"></div>
      <div class="err" id="ad-err" hidden></div>
      <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="submit" class="btn primary">${esc(t("save"))}</button></div>
    </form></section>`;
  }
  $("list").innerHTML = `<div class="adminbar"><h2>${esc(t("adminTitle"))}</h2></div>` + nav + body;
  const aq = $("aq");
  if (aq) aq.addEventListener("input", () => { S.admin.q = aq.value; const pos = aq.selectionStart; render(); const n = $("aq"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } });
  if ($("adform")) {
    $("ad-iban").addEventListener("input", e => { e.target.value = e.target.value.toUpperCase(); });
    $("adform").addEventListener("submit", async e => {
      e.preventDefault();
      const iban = $("ad-iban").value.replace(/\s/g, "").toUpperCase(), err = $("ad-err");
      if (iban && !ibanValid(iban)) { err.textContent = t("ibanErr"); err.hidden = false; return; }
      const a = {bank:$("ad-bank").value, holder:$("ad-holder").value.trim(), iban, cliq:$("ad-cliq").value.trim(),
                 price:Math.max(0, +$("ad-price").value || 0), trial_days:Math.max(0, Math.round(+$("ad-trial").value || 0)),
                 grace_days:Math.max(0, Math.round(+$("ad-grace").value || 0)), updated_at:new Date().toISOString()};
      await guarded(async () => { S.settings = must(await sb.from("app_settings").update(a).eq("id", 1).select().single()); S.admin.loaded = false; render(); }, t("profileSaved"));
    });
  }
}
function exportWaitCsv() {
  const head = ["Entreprise", "Activité", "Ville", "Responsable", "Téléphone", "E-mail", "Branches", "Note", "Langue", "Statut", "Date"];
  downloadCsv([head].concat((S.admin.wait || []).map(w => [w.biz_name, T.fr["act_" + w.activity], w.city, w.owner_name, w.phone, w.email, w.branches, w.note, w.lang, T.fr["wl_" + w.status], String(w.created_at).slice(0, 10)])), "daftar-matjari-liste-attente-");
}
function exportSellersCsv() {
  const today = isoDay(new Date()), grace = +(S.settings.grace_days ?? 3);
  const cols = ["Boutique","E-mail","WhatsApp","Instagram","Statut","Inscrite le","Payé jusqu'au","Commandes 30j","Commandes total","Ventes livrées 30j (JOD)","Total payé (JOD)","Paiement à vérifier (JOD)","Dernière commande","Dernière connexion","Doublon"];
  const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const lines = [cols.map(q).join(";")].concat(S.admin.rows.map(r => [r.shop_name, r.email, r.whatsapp, r.instagram, T.fr[adminStatus(r, today, grace)[1]],
    String(r.created_at || "").slice(0, 10), r.paid_until, r.orders_30d, r.orders_total, money(r.sales_30d), money(r.paid_total), money(r.pending_amount),
    String(r.last_order_at || "").slice(0, 10), String(r.last_sign_in_at || "").slice(0, 10), r.dup].map(q).join(";")));
  const blob = new Blob(["﻿" + lines.join("\r\n")], {type:"text/csv;charset=utf-8"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "daftar-abonnees-" + today + ".csv";
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ------------------------------------------------------------------ formulaire commande */
function openOrderForm() {
  F = {custId:S.custFilter || (S.customers.length ? "" : "__new"), name:"", phone:"", area:"", items:[{name:"", qty:1, price:""}], fee:(S.profile && +S.profile.delivery_fee) ? String(+S.profile.delivery_fee) : "", payment:"cod",
       due:new Date().toISOString().slice(0, 10), note:"", err:"", busy:false};
  renderForm();
}
function varPick(it, i) {
  const vs = it.product_id ? (S.stock || []).filter(r => r.product_id === it.product_id) : []; if (!vs.length) return "";
  const p = S.products.find(x => x.id === it.product_id);
  return `<select class="varpick" id="f-it-v-${i}" data-i="${i}" data-k="variant_id" aria-label="${esc(labA(p))}"><option value="" ${!it.variant_id ? "selected" : ""} disabled>${esc(t("ofVariant"))} : ${esc([labA(p), vs.some(r => r.size) ? labB(p) : ""].filter(Boolean).join(" / "))}…</option>
    ${vs.map(r => `<option value="${r.id}" ${it.variant_id === r.id ? "selected" : ""} ${stAvail(r) ? "" : "disabled"}>${esc(varLbl(r) || prodName(r.product_id))} — ${stAvail(r)} ${esc(t("ofLeft"))}</option>`).join("")}</select>`;
}
const formTotal = () => itemsTotal(F.items) + (+F.fee || 0);
function renderForm() {
  const opts = S.customers.slice().sort((a, b) => String(a.name).localeCompare(String(b.name))).map(c => `<option value="${c.id}" ${F.custId===c.id?"selected":""}>${esc(c.name)} · ${esc(c.phone)}</option>`).join("");
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="oform" novalidate>
    <h2>${esc(t("newOrder"))}</h2>
    <div class="field"><label for="f-cust">${esc(t("customer"))}</label>
      <select id="f-cust"><option value="" ${F.custId===""?"selected":""} disabled>${esc(t("existing"))}</option>${opts}<option value="__new" ${F.custId==="__new"?"selected":""}>${esc(t("addNew"))}</option></select></div>
    <div id="newcust" ${F.custId==="__new"?"":"hidden"}>
      <div class="grid2">
        <div class="field"><label for="f-name">${esc(t("name"))}</label><input id="f-name" value="${esc(F.name)}" autocomplete="off"></div>
        <div class="field"><label for="f-phone">${esc(t("phone"))}</label><input id="f-phone" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(F.phone)}"></div></div>
      <div style="margin-top:10px">${areaPick("f-area", F.area)}</div>
    </div>
    <div class="field"><span class="lbl">${esc(t("products"))}</span>
      <div class="rows"><div class="row rowhead"><span>${esc(t("product"))}</span><span>${esc(t("qty"))}</span><span>${esc(t("price"))} (${esc(t("cur"))})</span><span></span></div>${F.items.map((it, i) => `<div class="row">
        <input id="f-it-n-${i}" placeholder="${esc(t("product"))}" value="${esc(it.name)}" data-i="${i}" data-k="name" aria-label="${esc(t("product"))}">
        <input id="f-it-q-${i}" type="number" min="1" step="1" inputmode="numeric" value="${esc(it.qty)}" data-i="${i}" data-k="qty" aria-label="${esc(t("qty"))}" class="num">
        <input id="f-it-p-${i}" type="number" min="0" step="0.001" inputmode="decimal" placeholder="${esc(t("price"))}" value="${esc(it.price)}" data-i="${i}" data-k="price" aria-label="${esc(t("price"))}" class="num">
        <button type="button" class="x" data-act="rm-line" data-i="${i}" aria-label="${esc(t("del"))}" ${F.items.length<2?"disabled":""}>×</button></div>${varPick(it, i)}`).join("")}</div>
      <div class="actions" style="border:0;padding:0;margin-top:4px"><button type="button" class="linkbtn" data-act="add-line">${esc(t("addLine"))}</button>
      ${S.products.length ? `<select id="f-cat" class="catpick" aria-label="${esc(t("fromCatalog"))}"><option value="">${esc(t("fromCatalog"))}</option>${S.products.map(p => `<option value="${p.id}">${esc(p.name)} · ${money(p.price)}</option>`).join("")}</select>` : ""}</div></div>
    <div class="grid2">
      <div class="field"><label for="f-fee">${esc(t("delivery"))} (${esc(t("cur"))})</label><input id="f-fee" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(F.fee)}"></div>
      <div class="field"><label for="f-due">${esc(t("due"))}</label><input id="f-due" type="date" value="${esc(F.due)}"></div></div>
    <div class="field"><label for="f-addr">${esc(t("address"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="f-addr" value="${esc(F.address || "")}" placeholder="${esc(t("addressPh"))}" maxlength="200"></div>
    <div class="field"><span class="lbl">${esc(t("payment"))}</span><div class="seg">
      <button type="button" data-act="pay" data-v="cod" aria-pressed="${F.payment==="cod"}">${esc(t("cod"))}</button>
      <button type="button" data-act="pay" data-v="cliq" aria-pressed="${F.payment==="cliq"}">${esc(t("cliq"))}</button></div></div>
    <label class="check"><input type="checkbox" id="f-paid" ${F.paid ? "checked" : ""}> ${esc(t("alreadyPaid"))}</label>
    <div class="field"><label for="f-note">${esc(t("note"))}</label><input id="f-note" value="${esc(F.note)}"></div>
    <div class="sum"><span>${esc(t("total"))}</span><span class="total num" id="f-total">${money(formTotal())} ${esc(t("cur"))}</span></div>
    ${F.err ? `<div class="err">${esc(F.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><span class="spacer"></span><button type="submit" class="btn primary" ${F.busy?"disabled":""}>${esc(t("save"))}</button></div>
  </form></div>`;
  const form = $("oform");
  form.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.k) F.items[+el.dataset.i][el.dataset.k] = el.value;
    else ({"f-name":()=>F.name=el.value,"f-phone":()=>F.phone=el.value,"f-area":()=>F.area=el.value,"f-fee":()=>F.fee=el.value,"f-due":()=>F.due=el.value,"f-note":()=>F.note=el.value,"f-addr":()=>F.address=el.value}[el.id] || (()=>{}))();
    $("f-total").textContent = money(formTotal()) + " " + t("cur");
  });
  $("f-cust").addEventListener("change", e => { F.custId = e.target.value; $("newcust").hidden = F.custId !== "__new"; });
  $("f-paid").addEventListener("change", e => { F.paid = e.target.checked; });
  if ($("f-cat")) $("f-cat").addEventListener("change", e => {
    const p = S.products.find(x => x.id === e.target.value); if (!p) return;
    const empty = F.items.findIndex(i => !i.name.trim() && !i.price);
    const line = {name:p.name, qty:1, price:String(+p.price), product_id:p.id, variant_id:""};
    if (p.delivery_fee != null) F.fee = String(Math.max(+F.fee || 0, +p.delivery_fee));
    if (empty >= 0) F.items[empty] = line; else F.items.push(line);
    renderForm();
  });
  form.addEventListener("submit", e => { e.preventDefault(); submitOrder(); });
}
async function submitOrder() {
  if (F.busy) return;
  const lines = F.items.filter(i => i.name.trim() && +i.price > 0), need = {};
  for (const i of lines) { const vs = i.product_id ? (S.stock || []).filter(r => r.product_id === i.product_id) : [];
    if (!vs.length) continue;
    const v = vs.find(r => r.id === i.variant_id); if (!v) { F.err = t("ofVarNeed") + " « " + i.name.trim() + " »"; renderForm(); return; }
    need[v.id] = (need[v.id] || 0) + Math.max(1, +i.qty || 1);
    if (need[v.id] > stAvail(v)) { F.err = t("ofVarShort") + " « " + i.name.trim() + (varLbl(v) ? " — " + varLbl(v) : "") + " » : " + stAvail(v) + " " + t("ofLeft"); renderForm(); return; } }
  const items = lines.map(i => { const v = i.variant_id ? (S.stock || []).find(r => r.id === i.variant_id) : null, o = {name:i.name.trim() + (v && varLbl(v) && !i.name.includes("[") ? " [" + varLbl(v) + "]" : ""), qty:Math.max(1, +i.qty || 1), price:+i.price};
    if (i.product_id) o.product_id = i.product_id; if (v) o.variant_id = v.id; return o; });
  let cust = null;
  if (F.custId === "__new") { if (!F.name.trim() || !F.phone.trim()) { F.err = t("errCust"); renderForm(); return; } }
  else { cust = S.customers.find(c => c.id === F.custId); if (!cust) { F.err = t("errCust"); renderForm(); return; } }
  if (!items.length) { F.err = t("errItems"); renderForm(); return; }
  F.busy = true; F.err = ""; renderForm();
  const ok = await guarded(async () => {
    if (!cust) {
      cust = must(await sb.from("customers").insert({name:F.name.trim(), phone:F.phone.trim(), area:F.area.trim()}).select().single());
      S.customers.push(cust);
    }
    const row = must(await sb.from("orders").insert({customer_id:cust.id, customer_name:cust.name, phone:cust.phone, area:F.area.trim() || cust.area || "",
      items, delivery_fee:+F.fee || 0, payment:F.payment, status:"pending", due_date:F.due || null, note:F.note.trim(), address:(F.address || "").trim(), paid:!!F.paid}).select().single());
    S.orders.unshift(row);
    if (items.some(i => i.variant_id)) { await refreshStock(); S.moves = null; }
  }, t("saved"));
  if (ok) { closeModal(); S.status = "all"; render(); } else { F.busy = false; renderForm(); }
}

/* ------------------------------------------------------------------ formulaire client */
function openCustForm(id) {
  const c = id ? S.customers.find(x => x.id === id) : null;
  C = c ? {id:c.id, name:c.name, phone:c.phone, area:c.area, note:c.note, err:"", confirm:false} : {id:null, name:"", phone:"", area:"", note:"", err:"", confirm:false};
  renderCustForm();
}
function renderCustForm() {
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="cform" novalidate>
    <h2>${esc(C.id ? t("editCustomer") : t("newCustomer"))}</h2>
    <div class="grid2">
      <div class="field"><label for="c-name">${esc(t("name"))}</label><input id="c-name" value="${esc(C.name)}"></div>
      <div class="field"><label for="c-phone">${esc(t("phone"))}</label><input id="c-phone" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(C.phone)}"></div></div>
    ${areaPick("c-area", C.area)}
    <div class="field"><label for="c-note">${esc(t("note"))}</label><textarea id="c-note" rows="2">${esc(C.note)}</textarea></div>
    ${C.err ? `<div class="err">${esc(C.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0">
      ${C.id ? (C.confirm ? `<span class="confirm"><button type="button" class="btn danger" data-act="cust-del-yes">${esc(t("yes"))}</button><button type="button" class="btn ghost" data-act="cust-del-no">${esc(t("no"))}</button></span>` : `<button type="button" class="btn ghost" data-act="cust-del">${esc(t("del"))}</button>`) : ""}
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><button type="submit" class="btn primary">${esc(t("save"))}</button></div>
  </form></div>`;
  const f = $("cform");
  f.addEventListener("input", e => { const m = {"c-name":"name","c-phone":"phone","c-area":"area","c-note":"note"}[e.target.id]; if (m) C[m] = e.target.value; });
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (!C.name.trim() || !C.phone.trim()) { C.err = t("errCust"); renderCustForm(); return; }
    const body = {name:C.name.trim(), phone:C.phone.trim(), area:(C.area || "").trim(), note:(C.note || "").trim()};
    const ok = await guarded(async () => {
      const row = C.id ? must(await sb.from("customers").update(body).eq("id", C.id).select().single())
                       : must(await sb.from("customers").insert(body).select().single());
      upsertLocal(S.customers, row);
    }, t("custSaved"));
    if (ok) { closeModal(); render(); }
  });
}
function closeModal() { $("modal").innerHTML = ""; if (typeof PV !== "undefined" && PV && PUB && PUB.shop) { PV = null; seoShop(); } }

/* ------------------------------------------------------------------ lien boutique */
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window.navigator.standalone || matchMedia("(display-mode: standalone)").matches);
async function pushState() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return isIos() ? "ios" : "unsupported";
  if (Notification.permission === "denied") return "denied";
  try { const reg = await navigator.serviceWorker.ready; return (await reg.pushManager.getSubscription()) ? "on" : "off"; } catch (e) { return "off"; }
}
function notifCard() {
  if (S.push == null) pushState().then(st => { S.push = st; if (S.tab === "space" && !$("modal").innerHTML) render(); });
  const st = S.push || "off";
  const msg = {on:"notifOn", off:"notifOff", denied:"notifDenied", unsupported:"notifUnsupported", ios:"notifIos"}[st];
  return `<section class="card"><h3 class="sec">${esc(t("notifSec"))}</h3><small class="hint">${esc(t("notifHint"))}</small>
    ${st === "on" || st === "off" ? "" : `<p class="notifwarn">${esc(t(msg))}</p>`}
    ${S.pushErr && st !== "on" ? `<p class="notifwarn">${esc(t(/push service/i.test(S.pushErr) ? "notifPushSvc" : "notifErr"))} <small dir="ltr">[${esc(S.pushErr)}]</small></p>` : ""}
    <div class="actions" style="border:0;padding:0;align-items:center">${st === "on" || st === "off" ? `<span class="pill ${st === "on" ? "delivered" : "pending"}">${esc(t(msg))}</span>` : ""}<span class="spacer"></span>
      ${st === "on" ? `<button type="button" class="btn ghost" data-act="push-off">${esc(t("notifDisable"))}</button>` : st === "off" ? `<button type="button" class="btn primary" data-act="push-on">${esc(t("notifEnable"))}</button>` : ""}</div>
    </section>`;
}
function b64u(s) { const p = "=".repeat((4 - s.length % 4) % 4); const r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); }
async function pushOn() {
  try {
    if ((await Notification.requestPermission()) !== "granted") { S.push = "denied"; render(); return; }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const opts = {userVisibleOnly:true, applicationServerKey:b64u(CFG.VAPID_PUBLIC)};
    if (!sub) { try { sub = await reg.pushManager.subscribe(opts); }
      catch (e1) { console.warn(e1); const old = await reg.pushManager.getSubscription(); if (old) await old.unsubscribe();
        await new Promise(r => setTimeout(r, 800)); sub = await reg.pushManager.subscribe(opts); } }
    const j = sub.toJSON();
    await sb.from("push_subs").delete().eq("endpoint", j.endpoint);
    must(await sb.from("push_subs").insert({endpoint:j.endpoint, p256dh:j.keys.p256dh, auth:j.keys.auth}));
    S.push = "on"; render(); toast(t("notifDone"));
  } catch (e) { console.error(e); S.pushErr = String(e.message || e); toast(t("notifErr")); S.push = null; render(); }
}
async function pushOff() {
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription();
    if (sub) { await sb.from("push_subs").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); } } catch (e) { console.error(e); }
  S.push = "off"; render();
}
function ding() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.18].forEach((d, i) => { const o = a.createOscillator(), g = a.createGain();
  o.frequency.value = i ? 1320 : 880; g.gain.setValueAtTime(0.0001, a.currentTime + d); g.gain.exponentialRampToValueAtTime(0.25, a.currentTime + d + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + d + 0.25); o.connect(g).connect(a.destination); o.start(a.currentTime + d); o.stop(a.currentTime + d + 0.3); }); } catch (e) {} }
function contactBox() {
  const em = CFG.SUPPORT_EMAIL || "", wa = waNumber(CFG.SUPPORT_WHATSAPP || "");
  if (!em && !wa) return "";
  return `<section class="card"><h3 class="sec">${esc(t("contactUs"))}</h3><p class="muted">${esc(t("contactHint"))}</p>
    ${em ? `<div class="alias"><code dir="ltr">${esc(em)}</code><button type="button" class="btn" data-act="copy" data-v="${esc(em)}">${ico("link", 17)}${esc(t("copy"))}</button></div>` : ""}
    <div class="actions" style="border:0;padding:0">
      ${wa ? `<a class="btn wa" href="https://wa.me/${wa}" target="_blank" rel="noopener">${ico("wa", 17)}WhatsApp</a>` : ""}
      ${em ? `<a class="btn" href="mailto:${esc(em)}?subject=Daftar">${esc(t("writeEmail"))}</a>` : ""}</div></section>`;
}
function shopLinkBox() {
  const P = S.profile || {}; if (!P.slug) return "";
  const url = shopUrl(P.slug);
  const msg = (P.shop_name ? P.shop_name + "\n" : "") + "اطلبي/اطلب مباشرة من هنا:\n" + url;
  return `<section class="card linkbox"><h3 class="sec">${esc(t("shopLink"))}</h3><p class="muted">${esc(t("shopLinkHint"))}</p>
    <div class="alias"><code dir="ltr" class="url">${esc(url)}</code></div>
    <div class="actions" style="border:0;padding:0">
      <button type="button" class="btn" data-act="copy" data-v="${esc(url)}">${ico("link", 17)}${esc(t("copy"))}</button>
      <a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("shareWa"))}</a>
      <a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(t("open"))} ↗</a>
      <button type="button" class="btn" data-act="qr-open">▦ ${esc(t("qrBtn"))}</button></div></section>`;
}
// --- QR code de la boutique (bibliothèque vendor/qrcode.js, MIT)
function qrMake(text) { const q = qrcode(0, "M"); q.addData(text); q.make(); return q; }
function qrSvg(text) { return qrMake(text).createSvgTag({cellSize:6, margin:2, scalable:true, alt:"QR"}); }
function openQR() {
  const P = S.profile || {}, url = shopUrl(P.slug);
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="sheet qrsheet">
    <h2>▦ ${esc(t("qrTitle"))}</h2><small class="hint">${esc(t("qrHint"))}</small>
    <div class="qrcard">${P.logo_url ? `<img class="qrlogo" src="${esc(P.logo_url)}" alt="">` : ""}<b class="qrname">${esc(P.shop_name || "")}</b>
      <div class="qrimg">${qrSvg(url)}</div><span class="qrscan">${esc(t("qrScan"))}</span><code dir="ltr">${esc(url.replace(/^https?:\/\//, ""))}</code></div>
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn" data-act="qr-png">⬇ ${esc(t("qrPng"))}</button>
      <button type="button" class="btn" data-act="qr-print">🖨 ${esc(t("qrPrint"))}</button><span class="spacer"></span>
      <button type="button" class="btn ghost" data-act="close">${esc(t("close"))}</button></div></div></div>`;
}
function qrPng() {
  const P = S.profile || {}, url = shopUrl(P.slug), q = qrMake(url), n = q.getModuleCount();
  const W = 1000, H = 1250, cell = Math.floor(760 / (n + 4)), size = cell * (n + 4), x0 = (W - size) / 2, y0 = 190;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  const acc = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#9B2C47";
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.fillStyle = acc; g.fillRect(0, 0, W, 18);
  g.textAlign = "center"; g.fillStyle = "#1a1a1a"; g.font = "700 64px 'IBM Plex Sans Arabic', system-ui, sans-serif"; g.fillText(P.shop_name || "Daftar", W / 2, 130);
  g.fillStyle = "#000";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x0 + (k + 2) * cell, y0 + (r + 2) * cell, cell, cell);
  g.fillStyle = acc; g.font = "700 50px 'IBM Plex Sans Arabic', system-ui, sans-serif"; g.fillText(t("qrScan"), W / 2, y0 + size + 80);
  g.fillStyle = "#555"; g.font = "36px system-ui, sans-serif"; g.fillText(url.replace(/^https?:\/\//, ""), W / 2, y0 + size + 140);
  c.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "qr-" + (P.slug || "boutique") + ".png"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }, "image/png");
}
function printArea(html) {
  let box = document.getElementById("printarea");
  if (!box) { box = document.createElement("div"); box.id = "printarea"; document.body.appendChild(box); }
  box.innerHTML = html; document.body.classList.add("printing");
  const done = () => { document.body.classList.remove("printing"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done); setTimeout(() => { window.print(); setTimeout(done, 1500); }, 80);
}
function qrPrint() {
  const P = S.profile || {}, url = shopUrl(P.slug), svg = qrSvg(url), u = url.replace(/^https?:\/\//, "");
  printArea(`<div class="qrsheetp" dir="${lang === "ar" ? "rtl" : "ltr"}">${Array.from({length:12}, () => `<div class="qrst"><b>${esc(P.shop_name || "")}</b>${svg}<span>${esc(t("qrScan"))}</span><small dir="ltr">${esc(u)}</small></div>`).join("")}</div>`);
}

/* ------------------------------------------------------------------ produits */
function lowItems(p) { return (S.stock || []).filter(r => r.product_id === p.id && stAvail(r) <= stAlert(r)).map(r => [r.color, r.size].filter(Boolean).join(" ") + ": " + stAvail(r)); }
function stockLine(p) {
  const rs = (S.stock || []).filter(r => r.product_id === p.id); if (!rs.length) return "";
  const tot = rs.reduce((a, r) => a + stAvail(r), 0);
  return `<small class="stockline">📦 ${esc(t("stAvail"))} : <span class="pill ${tot === 0 ? "rejected" : rs.some(r => stAvail(r) <= stAlert(r)) ? "pending" : "delivered"}"><b class="num">${tot}</b></span>
    <button type="button" class="linkbtn" data-act="tab" data-k="stock">${esc(t("stTitle"))} ↗</button></small>`;
}
function marginTxt(price, cost) { const p = parseFloat(price), c = parseFloat(cost);
  if (!(p > 0) || !(c >= 0) || String(cost).trim() === "") return "";
  return ` <b class="margin ${p - c >= 0 ? "pos" : "neg"}">${esc(t("marginLbl"))} : ${money(p - c)} ${esc(t("cur"))} (${Math.round((p - c) / p * 100)}%)</b>`; }
// --- description automatique : IA (fonction « ai-describe ») sinon modèle de phrases
function descTemplate(name, cat, opts, shop) {
  const o = opts ? {fr:` Disponible en : ${opts}.`, en:` Available in: ${opts}.`, ar:` متوفر بـ: ${opts}.`}[lang] : "";
  const V = {fr:[`${name}, préparé avec soin${shop ? " par " + shop : ""}.${o} Commandez en un clic et recevez-le chez vous.`, `Faites-vous plaisir avec ${name}${cat ? " (" + cat + ")" : ""}, fait avec amour.${o} Commande simple et rapide.`],
    en:[`${name}, made with care${shop ? " by " + shop : ""}.${o} Order in one click and get it delivered to your door.`, `Treat yourself to ${name}${cat ? " (" + cat + ")" : ""}, made with love.${o} Quick and easy ordering.`],
    ar:[`${name} مُحضَّر بعناية${shop ? " من " + shop : ""}.${o} اطلبيه بنقرة واحدة ويصلك لباب البيت.`, `دلّلي نفسك بـ ${name}${cat ? " (" + cat + ")" : ""} المصنوع بحب.${o} طلب سهل وسريع.`]}[lang];
  return V[Math.floor(Math.random() * V.length)];
}
async function aiDescribe() {
  if (!PR || !PR.name.trim()) { PR.err = t("errProduct"); renderProdForm(); return; }
  const opts = cleanOptions(PR.options).map(g => g.n + ": " + g.c.map(c => c.n).join("، ")).join(" · ");
  PR.aiBusy = true; renderProdForm();
  let text = "", note = "";
  try {
    const r = await sb.functions.invoke("ai-describe", {body:{name:PR.name, category:PR.category, price:PR.price, options:opts, notes:PR.description, lang, shop:(S.profile || {}).shop_name}});
    if (r.error) { const st = r.error.context && r.error.context.status; if (st === 429) note = t("aiLimit"); throw r.error; }
    text = String((r.data && r.data.text) || "").trim(); if (!text) throw new Error("empty");
    note = t("aiDone");
  } catch (e) { console.warn(e); if (!note) { text = descTemplate(PR.name.trim(), String(PR.category || "").trim(), cleanOptions(PR.options).flatMap(g => g.c.map(c => c.n)).slice(0, 6).join("، "), (S.profile || {}).shop_name || ""); note = t("aiFallback"); } }
  PR.aiBusy = false; if (text) PR.description = text.slice(0, 500); renderProdForm(); toast(note);
}
// fichier « catalogue » au format Meta (Facebook / Instagram Shop)
function catalogCsv() {
  const P = S.profile || {}; if (!P.slug) return;
  const base = shopUrl(P.slug), today = todayIso();
  const rows = S.products.filter(p => !p.sale_until || p.sale_until >= today).map(p => {
    const img = [p.image_url].concat(Array.isArray(p.images) ? p.images : []).filter(Boolean);
    const sale = p.compare_price != null && +p.compare_price > +p.price;
    return {id:p.id, title:p.name, description:p.description || p.name, availability:p.available && p.stock !== 0 ? (p.preorder_on && p.preorder_on > today ? "preorder" : "in stock") : "out of stock",
      condition:"new", price:(sale ? (+p.compare_price).toFixed(3) : (+p.price).toFixed(3)) + " JOD", sale_price:sale ? (+p.price).toFixed(3) + " JOD" : "",
      link:base + "?p=" + encodeURIComponent(p.id), image_link:img[0] || "", additional_image_link:img.slice(1, 6).join(","), brand:P.shop_name || "Daftar",
      product_type:p.category || "", video_url:p.video_url || ""};
  }).filter(r => r.image_link);
  const cols = ["id", "title", "description", "availability", "condition", "price", "sale_price", "link", "image_link", "additional_image_link", "brand", "product_type", "video_url"];
  const q = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  const csv = [cols.join(",")].concat(rows.map(r => cols.map(c => q(r[c] ?? "")).join(","))).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"})); a.download = "catalogue-" + P.slug + ".csv";
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast(t("catDone").replace("{n}", rows.length));
}
function renderProducts() {
  $("toolbar").innerHTML = `<input class="search" id="q" type="search" placeholder="${esc(t("pSearch"))}" value="${esc(S.q)}"><button class="btn" data-act="im-open">${esc(t("imBtn"))}</button><button class="btn" data-act="cat-export">🛍️ ${esc(t("catBtn"))}</button><button class="btn primary" data-act="new-prod">${ico("plus", 18)}${esc(t("newProduct"))}</button>`;
  bindSearch();
  const q = S.q.trim().toLowerCase();
  const all = S.products.slice().sort((a, b) => String(a.category || "\uffff").localeCompare(String(b.category || "\uffff")) || (a.sort - b.sort) || String(a.created_at).localeCompare(String(b.created_at)));
  const list = all.filter(p => !q || [p.name, p.category, p.description].join(" ").toLowerCase().includes(q));
  if (!all.length) { $("list").innerHTML = emptyBox("products", t("eProdT"), t("noProducts"), `<button type="button" class="btn primary" data-act="new-prod">${ico("plus", 18)}${esc(t("newProduct"))}</button><button type="button" class="btn" data-act="im-open">${esc(t("imBtn"))}</button>`); return; }
  if (!list.length) { $("list").innerHTML = emptyBox("search", t("eNoMatchT"), t("eNoMatchX")); return; }
  const low = list.filter(p => lowItems(p).length), hasCats = all.some(p => p.category);
  const stockTxt = p => { const rs = (S.stock || []).filter(r => r.product_id === p.id); if (!rs.length) return "";
    const tot = rs.reduce((a, r) => a + stAvail(r), 0), cls = tot === 0 ? "rejected" : rs.some(r => stAvail(r) <= stAlert(r)) ? "pending" : "delivered";
    return `<span class="pill ${cls} num">${tot} ${esc(t("ofLeft"))}</span>`; };
  let lastCat = null;
  $("list").innerHTML = (low.length ? `<div class="banner warn">${esc(t("lowStockBanner"))} ${low.map(p => `<b>${esc(p.name)}</b> (${esc(lowItems(p).join("، "))})`).join(" · ")}</div>` : "") +
    `<div class="plist">${list.map(p => { const head = hasCats && p.category !== lastCat ? `<h3 class="catttl">${esc(p.category || t("catOther"))}</h3>` : ""; lastCat = p.category;
      const mg = p.cost_price != null && +p.price > 0 ? Math.round((+p.price - +p.cost_price) / +p.price * 100) : null;
      return `${head}<article class="prow ${p.available ? "" : "off"}" data-act="edit-prod" data-id="${p.id}" role="button" tabindex="0">
        <div class="pth">${p.image_url ? `<img src="${esc(p.image_url)}" alt="" loading="lazy">` : `<span aria-hidden="true">${esc((p.name || "?").slice(0, 1))}</span>`}</div>
        <div class="pl"><b class="pn">${esc(p.name)}</b>
          <div class="l2"><b class="num">${money(p.price)} <small>${esc(t("cur"))}</small></b>${mg != null ? `<span class="margin ${mg >= 0 ? "pos" : "neg"} num">${esc(t("marginLbl"))} ${mg}%</span>` : ""}</div>
          <div class="l3">${stockTxt(p)}${optSummary(p) ? `<span>${esc(t("optsLbl"))}</span>` : ""}${p.delivery_fee != null ? `<span>${esc(t("deliveryShort"))} <span class="num">${money(p.delivery_fee)}</span></span>` : ""}${p.available ? "" : `<span class="pill rejected">${esc(t("hidden"))}</span>`}</div></div>
        <button type="button" class="sw" role="switch" aria-checked="${!!p.available}" data-act="toggle-prod" data-id="${p.id}" title="${esc(t(p.available ? "hide" : "show"))}" aria-label="${esc(t("available"))}"><span></span></button>
      </article>`; }).join("")}</div>`;
}
function openProdForm(id) {
  const p = id ? S.products.find(x => x.id === id) : null;
  PR = p ? {id:p.id, name:p.name, price:String(+p.price), fee:p.delivery_fee == null ? "" : String(+p.delivery_fee), description:p.description || "", image_url:p.image_url || "", available:p.available, stock:p.stock == null ? "" : String(p.stock), cost:p.cost_price == null ? "" : String(+p.cost_price), category:p.category || "", options:JSON.parse(JSON.stringify(Array.isArray(p.options) ? p.options : [])), images:Array.isArray(p.images) ? p.images.slice() : [], note_label:p.note_label || "", note_required:!!p.note_required, compare:p.compare_price == null ? "" : String(+p.compare_price), preorder:p.preorder_on || "", until:p.sale_until || "", video:p.video_url || "", tiers:(Array.isArray(p.tiers) ? p.tiers : []).map(x => ({q:String(x.q), p:String(x.p)})), file:null, preview:"", err:"", busy:false, confirm:false}
         : {id:null, name:"", price:"", fee:"", description:"", image_url:"", available:true, stock:"", cost:"", category:"", options:[], preorder:"", until:"", video:"", tiers:[], file:null, preview:"", err:"", busy:false, confirm:false};
  renderProdForm();
}
function cleanOptions(opts) {
  return (opts || []).map(g => ({n:String(g.n || "").trim().slice(0, 60) || t(g.t === "many" ? "phExtras" : "phColor"), t:["one", "opt", "many"].includes(g.t) ? g.t : "one",
    c:(g.c || []).map(c => { const o = {n:String(c.n || "").trim().slice(0, 60), p:Math.max(0, Math.round((parseFloat(c.p) || 0) * 1000) / 1000)};
      if (c.img && /^https:\/\//.test(c.img) && c.img.length < 400) o.img = c.img;
      if (c.q !== undefined && c.q !== null && String(c.q).trim() !== "") o.q = Math.max(0, Math.floor(+c.q || 0)); return o; }).filter(c => c.n).slice(0, 20)}))
    .filter(g => g.c.length).slice(0, 5);
}
function optEditor() {
  const O = PR.options;
  return `<div class="field optsec"><span class="lbl">${esc(t("optSec"))} <span class="opt">(${esc(t("optional"))})</span></span><small class="hint">${esc(t("optHint"))}</small>
    ${O.map((g, gi) => `<div class="optgroup">
      <div class="grid2"><input data-og="${gi}" data-of="gn" value="${esc(g.n)}" placeholder="${esc(t(g.t === "many" ? "phExtras" : "phColor"))}" maxlength="60">
        <select data-og="${gi}" data-of="gt"><option value="one" ${g.t === "one" ? "selected" : ""}>${esc(t("gOne"))}</option><option value="opt" ${g.t === "opt" ? "selected" : ""}>${esc(t("gOpt"))}</option><option value="many" ${g.t === "many" ? "selected" : ""}>${esc(t("gMany"))}</option></select></div>
      ${g.c.map((c, ci) => `<div class="optrow"><label class="optimg" title="${esc(t("optPhoto"))}">${c.img ? `<img src="${esc(c.img)}" alt="">` : "📷"}<input type="file" accept="image/*" hidden data-optimg="${gi}:${ci}"></label><input data-og="${gi}" data-oc="${ci}" data-of="cn" value="${esc(c.n)}" placeholder="${esc(t(g.t === "many" ? "phExtra" : "phChoice"))}" maxlength="60">
        <input data-og="${gi}" data-oc="${ci}" data-of="cp" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(c.p === 0 || c.p === "0" ? "" : c.p)}" placeholder="+0 ${esc(t("cur"))}" aria-label="${esc(t("extraPrice"))}">
        <button type="button" class="btn ghost" data-act="opt-del-choice" data-og="${gi}" data-oc="${ci}" aria-label="×">×</button></div>`).join("")}
      <div class="actions" style="border:0;padding:0"><button type="button" class="btn" data-act="opt-add-choice" data-og="${gi}">${esc(t("addChoice"))}</button><span class="spacer"></span>
        <button type="button" class="btn ghost" data-act="opt-del-group" data-og="${gi}">${esc(t("delGroup"))}</button></div></div>`).join("")}
    ${O.length < 5 ? `<div class="actions" style="border:0;padding:0"><button type="button" class="btn" data-act="opt-add-group" data-v="opt">${esc(t("addChoiceGroup"))}</button>
      <button type="button" class="btn" data-act="opt-add-group" data-v="many">${esc(t("addExtrasGroup"))}</button></div>` : ""}</div>`;
}
const optSummary = p => (Array.isArray(p.options) ? p.options : []).map(g => `${g.n} (${g.c.length})`).join(" · ");
function renderProdForm() {
  const img = PR.preview || PR.image_url;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="prform" novalidate>
    <h2>${esc(PR.id ? t("editProduct") : t("newProduct"))}</h2>
    <div class="photo-pick"><div class="pimg big">${img ? `<img src="${esc(img)}" alt="">` : `<span aria-hidden="true">+</span>`}</div>
      <label class="btn" for="pr-file">${esc(img ? t("changePhoto") : t("choosePhoto"))}</label><input id="pr-file" type="file" accept="image/*" hidden></div>
    <div class="field"><span class="lbl">${esc(t("prMore"))} <span class="opt">(${(PR.images || []).length}/5)</span></span><div class="gal-edit">
      ${(PR.images || []).map((u, i) => `<div class="ge"><img src="${esc(u)}" alt=""><button type="button" data-act="pr-img-del" data-i="${i}" aria-label="×">×</button></div>`).join("")}
      ${(PR.images || []).length < 5 ? `<label class="ge add ${PR.imgBusy ? "busy" : ""}" title="${esc(t("prMore"))}">${ico("plus", 22)}<input type="file" id="pr-more" accept="image/*" multiple hidden></label>` : ""}</div>
      <small class="hint">${esc(t("prMoreHint"))}</small></div>
    <div class="grid2">
      <div class="field"><label for="pr-name">${esc(t("name"))}</label><input id="pr-name" value="${esc(PR.name)}" maxlength="120"></div>
      <div class="field"><label for="pr-price">${esc(t("price"))} (${esc(t("cur"))})</label><input id="pr-price" type="number" min="0" step="0.001" inputmode="decimal" class="num" value="${esc(PR.price)}"></div></div>
    <div class="field"><label for="pr-cmp">${esc(t("prCompare"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pr-cmp" type="number" min="0" step="0.001" inputmode="decimal" class="num" value="${esc(PR.compare || "")}"><small class="hint">${esc(t("prCompareHint"))}</small></div>
    <div class="field"><label for="pr-cost">${esc(t("costLbl"))} 🔒 <span class="opt">(${esc(t("optional"))})</span></label><input id="pr-cost" type="number" min="0" step="0.001" inputmode="decimal" class="num" value="${esc(PR.cost)}">
      <small class="hint" id="pr-margin">${esc(t("costHint"))}${marginTxt(PR.price, PR.cost)}</small></div>
    <div class="field"><label for="pr-fee">${esc(t("prodFee"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pr-fee" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(PR.fee)}"><small class="hint">${esc(t("prodFeeHint"))}</small></div>
    <div class="field"><label for="pr-cat">${esc(t("catLbl"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pr-cat" list="dl-cat" value="${esc(PR.category)}" placeholder="${esc(t("catPh"))}" maxlength="40">
      <datalist id="dl-cat">${[...new Set(S.products.map(p => p.category).filter(Boolean))].map(c => `<option value="${esc(c)}">`).join("")}</datalist><small class="hint">${esc(t("catHint"))}</small></div>
    <div class="field"><div class="lblrow"><label for="pr-desc">${esc(t("description"))} <span class="opt">(${esc(t("optional"))})</span></label>
      <button type="button" class="btn sm ai" data-act="ai-desc" ${PR.aiBusy ? "disabled" : ""}>✨ ${esc(PR.aiBusy ? t("aiBusy") : t("aiBtn"))}</button></div><textarea id="pr-desc" rows="3" maxlength="500">${esc(PR.description)}</textarea></div>
    <div class="field"><label for="pr-note">✍️ ${esc(t("noteLbl"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="pr-note" value="${esc(PR.note_label || "")}" maxlength="60" placeholder="${esc(t("notePh"))}">
      <label class="check" style="margin-top:6px"><input type="checkbox" id="pr-note-req" ${PR.note_required ? "checked" : ""}> ${esc(t("noteReq"))}</label><small class="hint">${esc(t("noteHint"))}</small></div>
    ${optEditor()}
    <details class="moresale" ${PR.preorder || PR.until || PR.video || (PR.tiers || []).length || PR.openMore ? "open" : ""}><summary>${esc(t("moreSale"))}</summary>
      <div class="grid2"><div class="field"><label for="pr-pre">${esc(t("preLbl"))}</label><input id="pr-pre" type="date" value="${esc(PR.preorder)}"><small class="hint">${esc(t("preHint"))}</small></div>
        <div class="field"><label for="pr-until">${esc(t("untilLbl"))}</label><input id="pr-until" type="date" value="${esc(PR.until)}"><small class="hint">${esc(t("untilHint"))}</small></div></div>
      <div class="field"><span class="lbl">${esc(t("tiersLbl"))}</span><small class="hint">${esc(t("tiersHint"))}</small>
        ${(PR.tiers || []).map((x, i) => `<div class="tierrow"><span>${esc(t("tierFrom"))}</span><input data-tier="${i}" data-tf="q" type="number" min="2" step="1" inputmode="numeric" class="num" value="${esc(x.q)}" aria-label="qty"><span>${esc(t("tierPcs"))}</span>
          <input data-tier="${i}" data-tf="p" type="number" min="0" step="0.001" inputmode="decimal" class="num" value="${esc(x.p)}" aria-label="price"><span>${esc(t("tierEach"))}</span><button type="button" class="btn sm ghost" data-act="tier-del" data-i="${i}" aria-label="×">✕</button></div>`).join("")}
        ${(PR.tiers || []).length < 4 ? `<button type="button" class="btn sm" data-act="tier-add">＋ ${esc(t("tierAdd"))}</button>` : ""}</div>
      <div class="field"><label for="pr-video">${esc(t("videoLbl"))}</label><input id="pr-video" dir="ltr" type="url" maxlength="300" placeholder="https://" value="${esc(PR.video)}"></div>
    </details>
    <label class="check"><input type="checkbox" id="pr-av" ${PR.available ? "checked" : ""}> ${esc(t("available"))}</label>
    ${PR.err ? `<div class="err">${esc(PR.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0">
      ${PR.id ? (PR.confirm ? `<span class="confirm">${esc(t("confirmDelProduct"))} <button type="button" class="btn danger" data-act="prod-del-yes">${esc(t("yes"))}</button><button type="button" class="btn ghost" data-act="prod-del-no">${esc(t("no"))}</button></span>` : `<button type="button" class="btn ghost" data-act="prod-del">${esc(t("del"))}</button>`) : ""}
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button>
      <button type="submit" class="btn primary" ${PR.busy ? "disabled" : ""}>${esc(PR.busy ? t("uploading") : t("save"))}</button></div>
  </form></div>`;
  const f = $("prform");
  f.addEventListener("input", e => { const m = {"pr-name":"name","pr-price":"price","pr-desc":"description","pr-fee":"fee","pr-stock":"stock","pr-cost":"cost","pr-cat":"category","pr-cmp":"compare","pr-note":"note_label","pr-pre":"preorder","pr-until":"until","pr-video":"video"}[e.target.id]; if (m) PR[m] = e.target.value;
    if (e.target.dataset.tier != null) PR.tiers[+e.target.dataset.tier][e.target.dataset.tf] = e.target.value; if (e.target.id === "pr-av") PR.available = e.target.checked;
    const d = e.target.dataset; if (d.og != null) { const g = PR.options[+d.og]; if (d.of === "gn") g.n = e.target.value; else if (d.of === "gt") g.t = e.target.value; else if (d.of === "cn") g.c[+d.oc].n = e.target.value; else if (d.of === "cp") g.c[+d.oc].p = e.target.value; else if (d.of === "cq") g.c[+d.oc].q = e.target.value; } });
  f.addEventListener("input", e => { if ((e.target.id === "pr-cost" || e.target.id === "pr-price") && $("pr-margin")) $("pr-margin").innerHTML = esc(t("costHint")) + marginTxt(PR.price, PR.cost); });
  f.addEventListener("change", async e => { const d = e.target.dataset; if (d.of === "gt") { PR.options[+d.og].t = e.target.value; renderProdForm(); return; }
    if (d.optimg) { const file = e.target.files && e.target.files[0]; if (!file) return; const [gi, ci] = d.optimg.split(":").map(Number);
      const lab = e.target.closest(".optimg"); if (lab) lab.classList.add("busy");
      try { const blob = await compressImage(file, 480, 0.8); const path = S.shopId + "/opt-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ".jpg";
        const up = await sb.storage.from("product-images").upload(path, blob, {contentType:"image/jpeg", upsert:false, cacheControl:"31536000"}); if (up.error) throw up.error;
        PR.options[gi].c[ci].img = sb.storage.from("product-images").getPublicUrl(path).data.publicUrl; PR.err = ""; }
      catch (err) { console.error(err); PR.err = t("photoErr"); }
      renderProdForm(); } });
  $("pr-av").addEventListener("change", e => { PR.available = e.target.checked; });
  $("pr-note-req").addEventListener("change", e => { PR.note_required = e.target.checked; });
  if ($("pr-more")) $("pr-more").addEventListener("change", async e => {
    const files = [...(e.target.files || [])].slice(0, 5 - (PR.images || []).length); if (!files.length) return;
    PR.imgBusy = true; renderProdForm();
    try { for (const file of files) { const blob = await compressImage(file); const path = S.shopId + "/g-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ".jpg";
        const up = await sb.storage.from("product-images").upload(path, blob, {contentType:"image/jpeg", upsert:false, cacheControl:"31536000"}); if (up.error) throw up.error;
        PR.images = (PR.images || []).concat(sb.storage.from("product-images").getPublicUrl(path).data.publicUrl); } PR.err = ""; }
    catch (err) { console.error(err); PR.err = t("photoErr"); }
    PR.imgBusy = false; renderProdForm(); });
  $("pr-file").addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    try { PR.file = await compressImage(file); PR.preview = URL.createObjectURL(PR.file); PR.err = ""; }
    catch (err) { console.error(err); PR.err = t("photoErr"); }
    renderProdForm();
  });
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (PR.busy) return;
    const price = parseFloat(PR.price);
    if (!PR.name.trim() || !(price >= 0)) { PR.err = t("errProduct"); renderProdForm(); return; }
    const vid = String(PR.video || "").trim(); if (vid && !/^https:\/\/\S+$/.test(vid)) { PR.err = t("videoErr"); renderProdForm(); return; }
    const tiers = (PR.tiers || []).map(x => ({q:Math.floor(+x.q || 0), p:Math.round((parseFloat(x.p) || 0) * 1000) / 1000})).filter(x => x.q >= 2 && x.p >= 0 && x.p < price)
      .sort((a, b) => a.q - b.q).filter((x, i, a) => !i || x.q !== a[i - 1].q).slice(0, 4);
    PR.busy = true; PR.err = ""; renderProdForm();
    try {
      let url = PR.image_url;
      if (PR.file) {
        const path = S.shopId + "/" + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ".jpg";
        const up = await sb.storage.from("product-images").upload(path, PR.file, {contentType:"image/jpeg", upsert:false, cacheControl:"31536000"});
        if (up.error) throw up.error;
        url = sb.storage.from("product-images").getPublicUrl(path).data.publicUrl;
      }
      const body = {name:PR.name.trim(), price, description:PR.description.trim(), image_url:url, available:PR.available,
                    delivery_fee:String(PR.fee).trim() === "" ? null : Math.max(0, +PR.fee || 0), options:cleanOptions(PR.options), images:(PR.images || []).slice(0, 5), note_label:String(PR.note_label || "").trim().slice(0, 60), note_required:!!(PR.note_required && String(PR.note_label || "").trim()), preorder_on:PR.preorder || null, sale_until:PR.until || null, tiers, video_url:vid.slice(0, 300),
                    compare_price:String(PR.compare || "").trim() === "" || !(parseFloat(PR.compare) > price) ? null : Math.round(parseFloat(PR.compare) * 1000) / 1000, category:String(PR.category || "").trim().slice(0, 40), cost_price:String(PR.cost).trim() === "" ? null : Math.max(0, Math.round((parseFloat(PR.cost) || 0) * 1000) / 1000)};
      const row = PR.id ? must(await sb.from("products").update(body).eq("id", PR.id).select().single())
                        : must(await sb.from("products").insert({...body, sort:S.products.length}).select().single());
      upsertLocal(S.products, row);
      closeModal(); PR = null; toast(t("productSaved")); render();
    } catch (err) { console.error(err); PR.busy = false; PR.err = (PR.file ? t("photoErr") : t("err")) + " [" + (err.message || err) + "]"; renderProdForm(); }
  });
}
function compressImage(file, max = 1000, q = 0.82) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
      const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? resolve(b) : reject(new Error("toBlob")), "image/jpeg", q);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
    img.src = url;
  });
}

/* ------------------------------------------------------------------ nouvelles commandes en ligne */
function startPolling() {
  clearInterval(pollTimer);
  pollTimer = setInterval(refreshOrders, 30000);
}
async function refreshOrders() {
  if (!S.user || S.view !== "app" || document.hidden) return;
  const r = await sb.from("orders").select("*").eq("seller_id", S.shopId).order("created_at", {ascending:false}).limit(1000);
  if (r.error || !r.data) return;
  const known = new Set(S.orders.map(o => o.id));
  const fresh = r.data.filter(o => !known.has(o.id));
  const sig = list => list.map(o => o.id + o.status + o.paid + o.updated_at).join("|");
  const changed = sig(r.data) !== sig(S.orders);
  S.orders = r.data;
  if (fresh.some(o => o.source === "shop")) {
    toast(t("newOnline")); ding(); syncBadge();
    const c = await sb.from("customers").select("*").eq("seller_id", S.shopId).order("name");
    if (!c.error) S.customers = c.data || S.customers;
  }
  if (changed && !$("modal").innerHTML && document.activeElement?.id !== "q") render();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshOrders(); });
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "refresh") refreshOrders(); });

/* ------------------------------------------------------------------ page de commande client */
async function loadPublic() {
  PUB = {loading:true, err:"", shop:null, products:[], qty:{}, lines:[], name:"", phone:"", area:"", due:"", payment:"cod", note:"", website:"", sent:null, busy:false, ferr:"", gift:{on:false, to:"", phone:"", msg:"", hide:false}};
  try { const b = JSON.parse(localStorage.getItem("daftar-buyer") || "null"); if (b) { PUB.name = b.name || ""; PUB.phone = b.phone || ""; PUB.area = b.area || ""; PUB.address = b.address || ""; } } catch (e) {}
  renderPublic();
  try {
    const r = await sb.rpc("get_shop", {p_slug:SHOP_SLUG});
    if (r.error) throw r.error;
    if (!r.data) PUB.err = "notfound";
    else {
      PUB.shop = r.data.shop; PUB.products = r.data.products || []; PUB.closed = !!r.data.closed;
      let chosen = null; try { chosen = localStorage.getItem("daftar-lang"); } catch (e) {}
      if (!T[chosen] && T[PUB.shop.lang]) lang = PUB.shop.lang;
      document.title = (PUB.shop.name || "Daftar") + " – Daftar"; seoShop();
      const pid = new URLSearchParams(location.search).get("p");
      if (pid && PUB.products.some(x => x.id === pid)) setTimeout(() => openPubView(pid), 50);
      const mt = myTracks(SHOP_SLUG); if (PUB.shop.loyalty && mt.length) sb.rpc("loyalty_status", {p_token:mt[0].t}).then(x => { if (!x.error && x.data) { PUB.loy = x.data; renderPublic(); } }, () => {});
      try { const rr = JSON.parse(sessionStorage.getItem("daftar-reorder") || "null"); if (rr && rr.slug === SHOP_SLUG) { sessionStorage.removeItem("daftar-reorder"); PUB.reorder = applyReorder(rr.items || []); } } catch (e) {}
    }
  } catch (e) { console.error(e); PUB.err = "load"; }
  PUB.loading = false; renderPublic();
  if (PUB.shop && !PUB.err) { trackVisit(); fbqInit(PUB.shop.pixel); ttqInit(PUB.shop.tt_pixel); }
  if (PUB.reorder) setTimeout(() => { const f = $("pubform"); if (f) f.scrollIntoView({block:"start", behavior:"smooth"}); }, 120);
}
const hasOpts = p => (Array.isArray(p.options) && p.options.length > 0) || hasVar(p) || !!p.note_label;
// --- « commander à nouveau » : remet les produits d'une ancienne commande dans le panier
function applyReorder(items) {
  let added = 0, skipped = 0;
  items.forEach(it => {
    const p = PUB.products.find(x => x.id === it.pid), qty = Math.max(1, Math.min(99, +it.qty || 1));
    if (!p || p.stock === 0) { skipped++; return; }
    if (!hasOpts(p)) { PUB.qty[p.id] = Math.min(p.stock == null ? 99 : p.stock, (PUB.qty[p.id] || 0) + qty); added++; return; }
    p.options = Array.isArray(p.options) ? p.options : [];
    if (p.options.length && !Array.isArray(it.opts)) { skipped++; return; }
    const opts = (it.opts || []).filter(o => p.options[o.g] && p.options[o.g].c[o.c]).map(o => ({g:+o.g, c:+o.c})).sort((a, b) => a.g - b.g || a.c - b.c);
    const sel = {}; opts.forEach(o => (sel[o.g] = sel[o.g] || []).push(o.c));
    if (p.options.some((g, gi) => g.t === "one" && !(sel[gi] || []).length)) { skipped++; return; }
    let vv = null; if (hasVar(p)) { vv = p.variants.find(v => v.id === it.vid); if (!vv || !(+vv.avail > 0)) { skipped++; return; } }
    const note = p.note_label ? String(it.note || "").slice(0, 120) : "";
    if (p.note_label && p.note_required && !note) { skipped++; return; }
    const L = optLine(p, sel); if (vv && varLabel(vv)) L.name += " [" + varLabel(vv) + "]"; if (note) L.name += " ✍️ «" + note + "»";
    const key = p.id + JSON.stringify(opts) + (vv ? vv.id : "") + "|" + note;
    PUB.lines.push({key, pid:p.id, opts, qty:vv ? Math.min(qty, +vv.avail) : qty, name:L.name, price:L.price, variant:vv ? vv.id : null, note}); added++;
  });
  return {added, skipped};
}
// --- livraison gratuite par zone : plus petit montant parmi les zones qui correspondent à l'adresse (null = aucune)
function zoneMin(sh, area) {
  const a = String(area || "").trim(); if (!a || !Array.isArray(sh.free_zones)) return null;
  const ms = sh.free_zones.filter(z => z.a && (a === z.a || a.startsWith(z.a + SEP))).map(z => Math.max(0, +z.m || 0));
  return ms.length ? Math.min(...ms) : null;
}
const hasVar = p => Array.isArray(p.variants) && p.variants.length > 0;
const varCart = vid => (PUB.lines || []).filter(l => l.variant === vid).reduce((a, l) => a + l.qty, 0);
const varLeft = v => Math.max(0, (+v.avail || 0) - varCart(v.id));
const varLabel = v => [v.color, v.size].filter(Boolean).join(" · ");
function pubLines() {
  const simple = PUB.products.filter(p => !hasOpts(p) && PUB.qty[p.id]).map(p => ({p, qty:PUB.qty[p.id], name:p.name, price:+p.price, opts:null}));
  const all = simple.concat((PUB.lines || []).map((l, i) => ({...l, i, p:PUB.products.find(x => x.id === l.pid)})).filter(l => l.p));
  const qn = {}; all.forEach(l => { qn[l.p.id] = (qn[l.p.id] || 0) + l.qty; });
  all.forEach(l => { const d = tierDelta(l.p, qn[l.p.id]); if (d > 0) { l.base = l.price; l.price = Math.max(0, Math.round((l.price - d) * 1000) / 1000); } });
  return all;
}
const pubSubtotal = () => pubLines().reduce((s, l) => s + l.qty * l.price, 0);
const pubCount = () => pubLines().reduce((a, l) => a + l.qty, 0);
function optLine(p, sel) {
  let price = +p.price; const labels = [];
  p.options.forEach((g, gi) => (sel[gi] || []).slice().sort((a, b) => a - b).forEach(ci => { const c = g.c[ci]; if (c) { price += +c.p || 0; labels.push(c.n); } }));
  return {name:p.name + (labels.length ? " (" + labels.join("، ") + ")" : ""), price:Math.round(price * 1000) / 1000};
}
let OS = null;
const inCart = pid => pubLines().filter(l => (l.pid || (l.p && l.p.id)) === pid).reduce((a, l) => a + l.qty, 0);
const prodLeft = p => p.stock == null ? Infinity : Math.max(0, p.stock - inCart(p.id));
function osMax() { const p = PUB.products.find(x => x.id === OS.pid); let m = prodLeft(p);
  if (hasVar(p)) { const v = curVar(p); m = Math.min(m, v ? varLeft(v) : 0); }
  Object.entries(OS.sel).forEach(([g, cs]) => cs.forEach(ci => { const c = p.options[g] && p.options[g].c[ci];
    if (c && c.q != null) { const used = (PUB.lines || []).filter(l => l.pid === p.id && l.opts.some(o => o.g === +g && o.c === ci)).reduce((a, l) => a + l.qty, 0); m = Math.min(m, Math.max(0, c.q - used)); } }));
  return m; }
function curVar(p) { return hasVar(p) ? p.variants.find(v => v.color === (OS.vc || "") && v.size === (OS.vs || "")) || null : null; }
function openOptSheet(pid) { const p = PUB.products.find(x => x.id === pid); const open = {};
  (p ? p.options : []).forEach((g, gi) => { if (g.t === "one") open[gi] = true; });
  const ops = p ? p.options : []; const fr = ops.findIndex(g => g.t === "one");
  OS = {pid, sel:{}, qty:1, err:"", open, note:"", g:ops.length ? (fr >= 0 ? fr : 0) : null}; renderOptSheet(); }
function renderOptSheet() {
  const p = PUB.products.find(x => x.id === OS.pid); if (!p) return;
  const L = optLine(p, OS.sel);
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><div class="sheet optsheet">
    ${p.image_url ? `<div class="pimg"><img src="${esc(p.image_url)}" alt=""></div>` : ""}
    <h2>${esc(p.name)}</h2>
    ${hasVar(p) ? (() => { const cols = [...new Set(p.variants.map(v => v.color))], hasC = cols.some(Boolean);
      if (!hasC) OS.vc = ""; const sizes = p.variants.filter(v => v.color === (OS.vc || "")), hasS = sizes.some(v => v.size);
      if (!hasS && sizes.length) OS.vs = "";
      const cLeft = c => p.variants.filter(v => v.color === c).reduce((a, v) => a + varLeft(v), 0);
      return `<div class="grid2 suppick">
        ${hasC ? `<div class="field"><label for="os-vc">${esc(labA(p))} *</label><select id="os-vc"><option value="" ${OS.vc == null ? "selected" : ""} disabled>${esc(t("stChoose"))}…</option>
          ${cols.map(c => `<option value="${esc(c)}" ${OS.vc === c ? "selected" : ""} ${cLeft(c) ? "" : "disabled"}>${esc(c)}${cLeft(c) ? "" : " — " + esc(t("outOfStock"))}</option>`).join("")}</select></div>` : ""}
        ${hasS ? `<div class="field" ${OS.vc == null && hasC ? "hidden" : ""}><label for="os-vs">${esc(labB(p))} *</label><select id="os-vs"><option value="" ${OS.vs == null ? "selected" : ""} disabled>${esc(t("stChoose"))}…</option>
          ${sizes.map(v => `<option value="${esc(v.size)}" ${OS.vs === v.size ? "selected" : ""} ${varLeft(v) ? "" : "disabled"}>${esc(v.size)}${!varLeft(v) ? " — " + esc(t("outOfStock")) : varLeft(v) <= 5 ? " — " + esc(t("leftN")) + " " + varLeft(v) : ""}</option>`).join("")}</select></div>` : ""}</div>`; })() : ""}
    ${!(Array.isArray(p.options) && p.options.length) ? `<div class="optsum num"><div><span>${esc(p.name)}${curVar(p) && varLabel(curVar(p)) ? ` <small>[${esc(varLabel(curVar(p)))}]</small>` : ""}</span><b>${money(p.price)}</b></div>
      <div class="tot"><span>${esc(t("total"))}${OS.qty > 1 ? ` (× ${OS.qty})` : ""}</span><b>${money(p.price * OS.qty)} ${esc(t("cur"))}</b></div></div>` : (() => { const lbl = c => `${c.n}${+c.p ? ` (+${money(c.p)} ${t("cur")})` : ""}`;
      const G = OS.g != null && p.options[OS.g] ? OS.g : null, g = G != null ? p.options[G] : null, sel = G != null ? (OS.sel[G] || []) : [];
      const avail = g ? g.c.map((c, ci) => [c, ci]).filter(([, ci]) => !sel.includes(ci)) : [];
      const picked = []; p.options.forEach((gg, gi) => (OS.sel[gi] || []).forEach(ci => gg.c[ci] && picked.push([gg, gi, gg.c[ci], ci])));
      const req = p.options.filter((gg, gi) => gg.t === "one" && !(OS.sel[gi] || []).length).map(gg => gg.n);
      return `<div class="grid2 suppick">
        <div class="field"><label for="os-g">${esc(t("supLbl"))}</label><select id="os-g"><option value="" ${G == null ? "selected" : ""} disabled>${esc(t("chooseSup"))}</option>
          ${p.options.map((gg, gi) => `<option value="${gi}" ${G === gi ? "selected" : ""}>${esc(gg.n)}${gg.t === "one" ? " *" : ""}</option>`).join("")}</select></div>
        <div class="field" ${g ? "" : "hidden"}><label for="os-c">${esc(t("choiceLbl"))}</label><select id="os-c"><option value="" selected disabled>${esc(t("chooseChoice"))}</option>
          ${avail.map(([c, ci]) => `<option value="${ci}" ${c.q === 0 ? "disabled" : ""}>${esc(lbl(c))}${c.q === 0 ? " — " + esc(t("outOfStock")) : c.q != null && c.q <= 3 ? " — " + esc(t("leftN")) + " " + c.q : ""}</option>`).join("")}</select></div></div>
      <div class="optsum num">
        <div><span>${esc(p.name)}</span><b>${money(p.price)}</b></div>
        ${picked.map(([gg, gi, c, ci]) => `<div><span>${c.img ? `<img src="${esc(c.img)}" alt="">` : ""}<small>${esc(gg.n)} :</small> ${esc(c.n)}</span>
          <span class="r"><b>${+c.p ? "+" + money(c.p) : "—"}</b><button type="button" data-act="os-unpick" data-og="${gi}" data-oc="${ci}" aria-label="×">×</button></span></div>`).join("")}
        <div class="tot"><span>${esc(t("total"))}${OS.qty > 1 ? ` (× ${OS.qty})` : ""}</span><b>${money(optLine(p, OS.sel).price * OS.qty)} ${esc(t("cur"))}</b></div></div>
      ${req.length ? `<small class="req">* ${esc(t("optRequired"))} : ${esc(req.join("، "))}</small>` : ""}`; })()}
    ${p.note_label ? `<div class="field notefield"><label for="os-note">✍️ ${esc(p.note_label)}${p.note_required ? " *" : ` <span class="opt">(${esc(t("optional"))})</span>`}</label><input id="os-note" maxlength="120" value="${esc(OS.note || "")}" placeholder="${esc(t("noteCustPh"))}"></div>` : ""}
    <div class="stepper" style="border:0;padding:0"><button type="button" data-act="os-qty" data-d="-1" ${OS.qty > 1 ? "" : "disabled"}>−</button><span class="num">${OS.qty}</span><button type="button" data-act="os-qty" data-d="1" ${OS.qty >= osMax() ? "disabled" : ""}>+</button></div>
    ${OS.err ? `<div class="err">${esc(OS.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><span class="spacer"></span>
      <button type="button" class="btn primary" data-act="os-add">${esc(t("pubAddToOrder"))} · <span class="num">${money(L.price * OS.qty)}</span> ${esc(t("cur"))}</button></div></div></div>`;
  if ($("os-note")) $("os-note").addEventListener("input", e => { OS.note = e.target.value; });
  if ($("os-vc")) $("os-vc").addEventListener("change", e => { OS.vc = e.target.value; OS.vs = null; OS.err = ""; OS.qty = 1; renderOptSheet(); });
  if ($("os-vs")) $("os-vs").addEventListener("change", e => { OS.vs = e.target.value; OS.err = ""; OS.qty = 1; renderOptSheet(); });
  if ($("os-g")) $("os-g").addEventListener("change", e => { OS.g = e.target.value === "" ? null : +e.target.value; renderOptSheet(); });
  if ($("os-c")) $("os-c").addEventListener("change", e => { if (e.target.value === "" || OS.g == null) return;
    const gi = OS.g, ci = +e.target.value, gg = PUB.products.find(x => x.id === OS.pid).options[gi];
    OS.sel[gi] = gg.t === "many" ? (OS.sel[gi] || []).concat(ci) : [ci]; OS.err = ""; renderOptSheet(); });
  $("modal").querySelectorAll("select[data-os-add]").forEach(el => el.addEventListener("change", () => {
    const g = +el.dataset.osAdd; if (el.value !== "") OS.sel[g] = (OS.sel[g] || []).concat(+el.value); renderOptSheet(); }));
  $("modal").querySelectorAll("select[data-os-sel]").forEach(el => el.addEventListener("change", () => {
    OS.sel[+el.dataset.osSel] = el.value === "" ? [] : [+el.value]; OS.err = ""; renderOptSheet(); }));
}
function optSheetAdd() {
  const p = PUB.products.find(x => x.id === OS.pid);
  p.options = Array.isArray(p.options) ? p.options : [];
  const miss = p.options.filter((g, gi) => g.t === "one" && !(OS.sel[gi] || []).length).map(g => g.n);
  const note = String(OS.note || "").replace(/\s+/g, " ").trim().slice(0, 120);
  if (p.note_label && p.note_required && !note) { OS.err = t("noteNeed") + " « " + p.note_label + " »"; renderOptSheet(); const ni = $("os-note"); if (ni) ni.focus(); return; }
  const pv = PUB.products.find(x => x.id === OS.pid);
  if (hasVar(pv) && !curVar(pv)) { OS.err = t("stPickVariant"); renderOptSheet(); return; }
  if (OS.qty > osMax()) { OS.err = osMax() ? t("leftN") + " " + osMax() : t("outOfStock"); renderOptSheet(); return; }
  if (miss.length) { p.options.forEach((g, gi) => { if (g.t === "one" && !(OS.sel[gi] || []).length) OS.open[gi] = true; }); OS.err = t("optMissing") + " " + miss.join("، "); renderOptSheet(); return; }
  const opts = []; Object.entries(OS.sel).forEach(([g, cs]) => cs.forEach(c => opts.push({g:+g, c})));
  opts.sort((a, b) => a.g - b.g || a.c - b.c);
  const vv = curVar(p), key = OS.pid + JSON.stringify(opts) + (vv ? vv.id : "") + "|" + (p.note_label ? note : ""), L = optLine(p, OS.sel);
  if (vv && varLabel(vv)) L.name += " [" + varLabel(vv) + "]";
  if (p.note_label && note) L.name += " ✍️ «" + note + "»";
  PUB.lines = PUB.lines || [];
  const ex = PUB.lines.find(l => l.key === key);
  if (ex) ex.qty = Math.min(99, ex.qty + OS.qty); else PUB.lines.push({key, pid:OS.pid, opts, qty:OS.qty, name:L.name, price:L.price, variant:vv ? vv.id : null, note:p.note_label ? note : ""});
  fbqT("AddToCart", {content_ids:[p.id], content_name:p.name, value:L.price * OS.qty});
  OS = null; closeModal(); renderPublic();
}
/* ------------------------------------------------------------------ avis, pixel, visites, messages groupés */
const stars = (n, size) => `<span class="stars" style="--s:${size || 16}px" aria-label="${n}/5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= Math.round(n) ? "on" : ""}">★</i>`).join("")}</span>`;
// --- Pixel Facebook / Instagram (vitrine)
function fbqInit(id) {
  if (!id || !/^\d{10,20}$/.test(id) || window.fbq) return;
  /* code officiel Meta, chargé seulement si la vendeuse a mis son ID de pixel */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", id); window.fbq("track", "PageView");
}
function fbqT(ev, data) { try { if (window.fbq) window.fbq("track", ev, Object.assign({currency:"JOD"}, data || {})); } catch (e) {}
  try { const m = {AddToCart:"AddToCart", Purchase:"PlaceAnOrder", ViewContent:"ViewContent", InitiateCheckout:"InitiateCheckout"}[ev];
    if (window.ttq && m) window.ttq.track(m, {currency:"JOD", value:(data && data.value) || 0}); } catch (e) {} }
// --- Pixel TikTok (vitrine) : chargé seulement si la vendeuse a mis son ID
function ttqInit(id) {
  if (!id || !/^[A-Za-z0-9]{8,40}$/.test(id) || window.ttq) return;
  /* code officiel TikTok */
  !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
    ttq.load = function (e, n) { var r = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; ttq._o = ttq._o || {}; ttq._o[e] = n || {};
      var s = d.createElement("script"); s.type = "text/javascript"; s.async = !0; s.src = r + "?sdkid=" + e + "&lib=" + t; var f = d.getElementsByTagName("script")[0]; f.parentNode.insertBefore(s, f); };
    ttq.load(id); ttq.page(); }(window, document, "ttq");
}
const TT_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>`;
function ttBtn(sh) { const u = socialUrl(sh.tiktok, "tt"); return u ? `<a class="hb tt" href="${esc(u)}" target="_blank" rel="noopener">${TT_SVG}<span>TikTok</span></a>` : ""; }
// --- visites
function trackVisit() { try { const k = "daftar-v-" + SHOP_SLUG + "-" + new Date().toISOString().slice(0, 10); if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch (e) {} sb.rpc("track_visit", {p_slug:SHOP_SLUG}).then(() => {}, () => {}); }
// --- avis sur la vitrine
const WALLETS = [["Zain Cash", "#6E2C91"], ["Orange Money", "#FF7900"], ["UWallet", "#00A0DF"], ["Dinarak", "#1B9C5A"]];
function walletRow() { return `<div class="wallets"><small class="muted">${esc(t("cliqWalletHint"))}</small><div class="wchips">${["CliQ"].concat(WALLETS.map(w => w[0])).map((n, i) => `<span class="wchip" style="--w:${i ? WALLETS[i - 1][1] : "var(--accent)"}">${esc(n)}</span>`).join("")}</div></div>`; }
function pubReviews(sh) {
  const R = Array.isArray(sh.reviews) ? sh.reviews : []; if (!R.length) return "";
  const when = d => new Date(d).toLocaleDateString(LOCALE[lang], {day:"numeric", month:"short"});
  return `<section class="revs" id="revs"><div class="revs-h"><h2 class="vtitle">${esc(t("rvTitle"))}</h2>${sh.rating && sh.rating.n ? `<span class="rvavg"><b class="num">${esc(sh.rating.avg)}</b>${stars(sh.rating.avg, 18)}<small class="muted num">(${sh.rating.n})</small></span>` : ""}</div>
    <div class="revrow">${R.map(r => `<article class="rev">${stars(r.rating, 15)}${r.comment ? `<p>${esc(r.comment)}</p>` : ""}<small class="muted"><b>${esc(r.name || "—")}</b> · ${esc(when(r.created_at))}</small></article>`).join("")}</div></section>`;
}
// --- avis : formulaire sur la page de suivi
function trackReview(o) {
  if (o.status !== "delivered") return "";
  if (o.review) return `<div class="rvdone">${stars(o.review.rating, 20)}<span>${esc(t("rvThanks"))}</span></div>`;
  const r = TRK.rate || 0;
  return `<div class="rvform"><b>${esc(t("rvAsk"))}</b>
    <div class="rvpick" role="radiogroup">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-act="rv-star" data-v="${i}" aria-pressed="${i <= r}" aria-label="${i}">★</button>`).join("")}</div>
    <textarea id="rv-c" rows="2" maxlength="400" placeholder="${esc(t("rvPh"))}">${esc(TRK.rvc || "")}</textarea>
    ${TRK.rverr ? `<small class="err">${esc(TRK.rverr)}</small>` : ""}
    <button type="button" class="btn primary" data-act="rv-send" ${r ? "" : "disabled"}>${esc(t("rvSend"))}</button></div>`;
}
// --- vendeuse : liste des avis
async function loadReviews() {
  S.reviews = {loading:true};
  const r = await sb.from("reviews").select("*").eq("seller_id", S.shopId).order("created_at", {ascending:false}).limit(500);
  S.reviews = r.error ? {err:true, rows:[]} : {rows:(r.data || []).slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))};
  if (S.tab === "reviews") render();
}
function renderReviews() {
  $("toolbar").innerHTML = "";
  if (!S.reviews) { loadReviews(); }
  if (!S.reviews || S.reviews.loading) { $("list").innerHTML = skel(); return; }
  if (S.reviews.err) { $("list").innerHTML = `<div class="banner warn">${esc(t("rvNoTable"))}</div>`; return; }
  const R = S.reviews.rows, vis = R.filter(r => r.visible), avg = vis.length ? vis.reduce((a, r) => a + r.rating, 0) / vis.length : 0;
  const dist = [5, 4, 3, 2, 1].map(n => [n, R.filter(r => r.rating === n).length]);
  $("list").innerHTML = `<section class="card rvsum"><div class="rvbig"><b class="num">${vis.length ? avg.toFixed(1) : "—"}</b>${stars(avg, 22)}<small class="muted">${vis.length} ${esc(t("rvN"))}</small></div>
      <div class="rvbars">${dist.map(([n, c]) => `<div><span class="num">${n}★</span><i><b style="width:${R.length ? Math.round(c / R.length * 100) : 0}%"></b></i><span class="num">${c}</span></div>`).join("")}</div></section>
    <small class="hint">${esc(t("rvHint"))}</small>
    ${R.length ? `<div class="list">${R.map(r => `<article class="card rvcard ${r.visible ? "" : "off"}"><div class="card-h"><div>${stars(r.rating, 16)} <b>${esc(r.name || "—")}</b> <small class="muted">· ${esc(fmtShort(r.created_at))}</small></div>
        <button type="button" class="sw" role="switch" aria-checked="${!!r.visible}" data-act="rv-vis" data-id="${r.id}" title="${esc(t(r.visible ? "rvHide" : "rvShow"))}" aria-label="${esc(t("rvShown"))}"><span></span></button></div>
        ${r.comment ? `<p class="rvc">${esc(r.comment)}</p>` : ""}${r.visible ? "" : `<small class="muted">${esc(t("rvHidden"))}</small>`}</article>`).join("")}</div>`
      : emptyBox("reviews", t("rvEmptyT"), t("rvEmptyX"))}`;
}
// --- vendeuse : message groupé (une conversation WhatsApp à la fois)
let BC = null;
function custStats() { const st = {}; S.orders.forEach(o => { if (!o.customer_id) return; const s = st[o.customer_id] || (st[o.customer_id] = {n:0, last:""}); s.n++; if (o.created_at > s.last) s.last = o.created_at; }); return st; }
function bcList() {
  const st = custStats(), now = Date.now(), days = d => d ? (now - new Date(d)) / 864e5 : 1e9;
  return S.customers.filter(c => waNumber(c.phone)).filter(c => {
    const s = st[c.id] || {n:0, last:""};
    return BC.aud === "all" ? true : BC.aud === "recent" ? days(s.last) <= 30 : BC.aud === "sleep" ? s.n > 0 && days(s.last) > 60 : BC.aud === "loyal" ? s.n >= 3 : BC.aud === "city" ? (c.area || "").split(" – ")[0] === BC.city : true; });
}
function bcText(c) { const P = S.profile || {}; return BC.msg.replace(/\{name\}|\{الاسم\}|\{nom\}/g, (c.name || "").trim().split(" ")[0]) + (BC.link && P.slug ? "\n" + shopUrl(P.slug) : ""); }
function openBroadcast() { BC = {aud:"all", city:"", msg:"", link:true, sent:{}}; renderBroadcast(); }
function renderBroadcast() {
  const list = bcList(), cities = [...new Set(S.customers.map(c => (c.area || "").split(" – ")[0]).filter(Boolean))].sort();
  const tpls = [["bcT1", "bcM1"], ["bcT2", "bcM2"], ["bcT3", "bcM3"]];
  const sent = list.filter(c => BC.sent[c.id]).length;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="sheet bcsheet">
    <h2>📣 ${esc(t("bcTitle"))}</h2><small class="hint">${esc(t("bcHint"))}</small>
    <div class="field"><label for="bc-aud">${esc(t("bcAud"))}</label><select id="bc-aud">${[["all", "bcAll"], ["recent", "bcRecent"], ["loyal", "bcLoyal"], ["sleep", "bcSleep"], ["city", "bcCity"]].map(([v, l]) => `<option value="${v}" ${BC.aud === v ? "selected" : ""}>${esc(t(l))}</option>`).join("")}</select></div>
    ${BC.aud === "city" ? `<div class="field"><label for="bc-city">${esc(t("city"))}</label><select id="bc-city"><option value="">—</option>${cities.map(c => `<option ${BC.city === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>` : ""}
    <div class="field"><span class="lbl">${esc(t("bcTpl"))}</span><div class="chips">${tpls.map(([a, b]) => `<button type="button" class="chip" data-act="bc-tpl" data-v="${b}">${esc(t(a))}</button>`).join("")}</div></div>
    <div class="field"><label for="bc-msg">${esc(t("bcMsg"))}</label><textarea id="bc-msg" rows="4" maxlength="800" placeholder="${esc(t("bcPh"))}">${esc(BC.msg)}</textarea><small class="hint">${esc(t("bcName"))}</small></div>
    <label class="check"><input type="checkbox" id="bc-link" ${BC.link ? "checked" : ""}> ${esc(t("bcLink"))}</label>
    <div class="bchead"><b>${list.length} ${esc(t("bcPeople"))}</b>${list.length ? `<span class="muted num">${sent}/${list.length} ${esc(t("bcSent"))}</span>` : ""}<span class="spacer"></span>
      ${list.length ? `<button type="button" class="btn sm" data-act="bc-copy">${ico("link", 15)}${esc(t("bcCopy"))}</button>` : ""}</div>
    ${list.length ? `<div class="bclist">${list.map(c => `<div class="bcrow ${BC.sent[c.id] ? "done" : ""}"><span><b>${esc(c.name)}</b><small class="muted num" dir="ltr">${esc(c.phone)}</small></span>
        ${BC.msg.trim() ? `<a class="btn sm ${BC.sent[c.id] ? "ghost" : "wa"}" href="https://wa.me/${waNumber(c.phone)}?text=${encodeURIComponent(bcText(c))}" target="_blank" rel="noopener" data-act="bc-sent" data-id="${c.id}">${BC.sent[c.id] ? "✓ " + esc(t("bcDone")) : ico("wa", 15) + esc(t("bcSend"))}</a>` : ""}</div>`).join("")}</div>`
      : `<div class="empty sm"><p>${esc(t("bcNone"))}</p></div>`}
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("bcClose"))}</button></div></div></div>`;
  $("bc-aud").addEventListener("change", e => { BC.aud = e.target.value; renderBroadcast(); });
  if ($("bc-city")) $("bc-city").addEventListener("change", e => { BC.city = e.target.value; renderBroadcast(); });
  $("bc-msg").addEventListener("change", e => { BC.msg = e.target.value; renderBroadcast(); });
  $("bc-msg").addEventListener("input", e => { BC.msg = e.target.value; });
  $("bc-link").addEventListener("change", e => { BC.link = e.target.checked; renderBroadcast(); });
}
// --- vendeuse : réglage pixel
function pixelCard() {
  const P = S.profile || {};
  return `<section class="card"><h3 class="sec">📈 ${esc(t("pxSec"))}</h3><small class="hint">${esc(t("pxHint"))}</small>
    <div class="field"><label for="px-id">${esc(t("pxLbl"))}</label><input id="px-id" dir="ltr" inputmode="numeric" maxlength="20" value="${esc(P.fb_pixel || "")}" placeholder="123456789012345"></div>
    <small class="hint">${esc(t("pxWhere"))}</small>
    <div class="field"><label for="tt-px">${esc(t("ttPxLbl"))}</label><input id="tt-px" dir="ltr" maxlength="40" value="${esc(P.tt_pixel || "")}" placeholder="C4ABC123DEF456"></div>
    <small class="hint">${esc(t("ttPxWhere"))}</small>
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="px-save">${esc(t("save"))}</button></div></section>`;
}

/* ------------------------------------------------------------------ pages légales, aide, dépenses */
const LEGAL_PAGE = ["terms", "privacy"].includes(new URLSearchParams(location.search).get("page")) ? new URLSearchParams(location.search).get("page") : "";
const legalUrl = k => SITE + "?page=" + k;
const LEGAL = {
  fr: {
    terms: ["Conditions d’utilisation", [
      ["Le service", "Daftar est une application en ligne qui permet aux vendeuses (« la vendeuse ») de créer une vitrine, de recevoir et de gérer des commandes, leurs clientes, leur stock et leurs livraisons. Daftar fournit l’outil : il n’est ni vendeur, ni acheteur, ni transporteur des produits."],
      ["Compte", "La vendeuse fournit des informations exactes, protège son mot de passe et reste responsable de tout ce qui est fait depuis son compte, y compris par les membres de son équipe."],
      ["Abonnement", "Après la période d’essai gratuite, l’utilisation est payante par abonnement mensuel, payé d’avance (CliQ ou virement). Sans paiement, après un court délai de grâce, la vitrine est suspendue ; les données sont conservées. L’abonnement est sans engagement."],
      ["Produits et ventes", "La vendeuse est seule responsable de ses produits, prix, descriptions, photos, de la qualité, de la livraison, des paiements, des échanges et remboursements, et du respect des lois en vigueur en Jordanie (hygiène, licences, protection des consommateurs, etc.)."],
      ["Contenus interdits", "Il est interdit de vendre ou de publier des produits illégaux, dangereux, contrefaits, ou des contenus trompeurs, offensants ou qui portent atteinte aux droits d’autrui. Daftar peut suspendre un compte qui ne respecte pas ces règles."],
      ["Données des clientes", "La vendeuse utilise les coordonnées de ses clientes uniquement pour traiter leurs commandes et les informer, et respecte leur vie privée (voir la politique de confidentialité)."],
      ["Disponibilité et responsabilité", "Nous faisons de notre mieux pour que le service fonctionne en permanence, sans pouvoir le garantir. Daftar n’est pas responsable des litiges entre la vendeuse et ses clientes, ni des pertes indirectes."],
      ["Modifications et contact", "Ces conditions peuvent évoluer ; la vendeuse est informée des changements importants. Pour toute question : l’adresse e-mail indiquée en bas de page."]]],
    privacy: ["Politique de confidentialité", [
      ["Données collectées", "Vendeuses : e-mail, nom de la boutique, numéro WhatsApp, liens des réseaux sociaux, produits, commandes, paiements d’abonnement. Clientes : prénom et nom, téléphone, ville, adresse de livraison, contenu de la commande, et la capture de paiement CliQ si elle est envoyée."],
      ["Utilisation", "Ces données servent uniquement à faire fonctionner le service : traiter et livrer les commandes, afficher la vitrine, envoyer les notifications, calculer les statistiques de la boutique. Nous ne vendons aucune donnée."],
      ["Qui voit quoi", "Chaque vendeuse voit uniquement ses propres commandes et clientes. Les clientes ne voient que leur propre commande, via leur lien de suivi. Les captures de paiement sont privées."],
      ["Hébergement et sécurité", "Les données sont hébergées chez des prestataires reconnus (Supabase, Netlify) avec connexion chiffrée (HTTPS) et accès protégé par des règles de sécurité."],
      ["Statistiques et publicité", "La vitrine compte le nombre de visites, sans identifier les personnes. Si une vendeuse active son pixel Facebook, Meta peut recevoir des informations de navigation sur sa vitrine pour mesurer ses publicités."],
      ["Durée de conservation", "Les données sont conservées tant que le compte de la vendeuse est actif, puis supprimées à sa demande ou à la fermeture du compte."],
      ["Vos droits", "Toute personne peut demander l’accès, la correction ou la suppression de ses données en écrivant à l’adresse e-mail en bas de page. Une cliente peut aussi s’adresser directement à la vendeuse."],
      ["Contact", "Pour toute question sur la confidentialité, écrivez-nous à l’adresse e-mail indiquée en bas de page."]]]
  },
  en: {
    terms: ["Terms of use", [
      ["The service", "Daftar is an online app that lets sellers (“the seller”) create a storefront and manage orders, customers, stock and deliveries. Daftar provides the tool: it is not the seller, buyer or carrier of the products."],
      ["Account", "The seller provides accurate information, keeps her password safe and is responsible for everything done from her account, including by her team members."],
      ["Subscription", "After the free trial, use requires a monthly subscription paid in advance (CliQ or bank transfer). Without payment, after a short grace period, the storefront is suspended; data is kept. No commitment."],
      ["Products and sales", "The seller alone is responsible for her products, prices, descriptions, photos, quality, delivery, payments, exchanges and refunds, and for complying with the laws in force in Jordan."],
      ["Prohibited content", "Selling or posting illegal, dangerous or counterfeit products, or misleading, offensive or infringing content is prohibited. Daftar may suspend an account that breaks these rules."],
      ["Customer data", "The seller uses her customers’ details only to process their orders and inform them, and respects their privacy (see the privacy policy)."],
      ["Availability and liability", "We do our best to keep the service running at all times, without being able to guarantee it. Daftar is not liable for disputes between the seller and her customers, nor for indirect losses."],
      ["Changes and contact", "These terms may change; sellers are informed of important changes. For any question: the email address at the bottom of the page."]]],
    privacy: ["Privacy policy", [
      ["Data collected", "Sellers: email, shop name, WhatsApp number, social links, products, orders, subscription payments. Customers: name, phone, city, delivery address, order content, and the CliQ payment screenshot if sent."],
      ["Use", "This data is used only to run the service: process and deliver orders, show the storefront, send notifications, compute the shop’s statistics. We never sell data."],
      ["Who sees what", "Each seller only sees her own orders and customers. Customers only see their own order, through their tracking link. Payment screenshots are private."],
      ["Hosting and security", "Data is hosted by recognised providers (Supabase, Netlify) with encrypted connections (HTTPS) and access protected by security rules."],
      ["Statistics and advertising", "The storefront counts visits without identifying people. If a seller activates her Facebook pixel, Meta may receive browsing information from her storefront to measure her ads."],
      ["Retention", "Data is kept while the seller’s account is active, then deleted on request or when the account is closed."],
      ["Your rights", "Anyone can ask to access, correct or delete their data by writing to the email address at the bottom of the page. Customers can also contact the seller directly."],
      ["Contact", "For any privacy question, write to us at the email address at the bottom of the page."]]]
  },
  ar: {
    terms: ["شروط الاستخدام", [
      ["الخدمة", "دفتر تطبيق إلكتروني يتيح للبائعات («البائعة») إنشاء واجهة متجر واستقبال الطلبات وإدارتها مع الزبائن والمخزون والتوصيل. دفتر يوفّر الأداة فقط: ليس بائعاً ولا مشترياً ولا ناقلاً للمنتجات."],
      ["الحساب", "تلتزم البائعة بتقديم معلومات صحيحة وحماية كلمة المرور، وهي مسؤولة عن كل ما يتم من حسابها بما في ذلك أعضاء فريقها."],
      ["الاشتراك", "بعد الفترة المجانية، يكون الاستخدام باشتراك شهري يُدفع مقدماً (كليك أو تحويل بنكي). عند عدم الدفع وبعد مهلة قصيرة، تُوقف الواجهة مؤقتاً مع الاحتفاظ بالبيانات. الاشتراك بدون أي التزام."],
      ["المنتجات والمبيعات", "البائعة وحدها مسؤولة عن منتجاتها وأسعارها وأوصافها وصورها وجودتها والتوصيل والدفع والاستبدال والاسترجاع، وعن احترام القوانين المعمول بها في الأردن."],
      ["المحتوى الممنوع", "يُمنع بيع أو نشر منتجات غير قانونية أو خطرة أو مقلّدة، أو محتوى مضلل أو مسيء أو يعتدي على حقوق الغير. يحق لدفتر إيقاف أي حساب يخالف هذه القواعد."],
      ["بيانات الزبائن", "تستخدم البائعة بيانات زبائنها فقط لتنفيذ طلباتهم وإبلاغهم، وتحترم خصوصيتهم (راجعي سياسة الخصوصية)."],
      ["توفر الخدمة والمسؤولية", "نبذل جهدنا لتعمل الخدمة باستمرار دون أن نضمن ذلك. دفتر غير مسؤول عن النزاعات بين البائعة وزبائنها ولا عن الخسائر غير المباشرة."],
      ["التعديلات والتواصل", "قد تتغيّر هذه الشروط، ويتم إبلاغ البائعات بأي تغيير مهم. لأي سؤال: البريد الإلكتروني أسفل الصفحة."]]],
    privacy: ["سياسة الخصوصية", [
      ["البيانات التي نجمعها", "البائعات: البريد الإلكتروني، اسم المتجر، رقم واتساب، روابط التواصل، المنتجات، الطلبات، دفعات الاشتراك. الزبائن: الاسم، الهاتف، المدينة، عنوان التوصيل، محتوى الطلب، وصورة إيصال كليك عند إرسالها."],
      ["الاستخدام", "تُستعمل هذه البيانات فقط لتشغيل الخدمة: تنفيذ الطلبات وتوصيلها، عرض الواجهة، إرسال الإشعارات، وحساب إحصائيات المتجر. لا نبيع أي بيانات."],
      ["من يرى ماذا", "كل بائعة ترى طلباتها وزبائنها فقط. الزبونة ترى طلبها فقط عبر رابط التتبّع. صور إيصالات الدفع خاصة."],
      ["الاستضافة والأمان", "البيانات مستضافة لدى مزوّدين معروفين (Supabase وNetlify) باتصال مشفّر (HTTPS) ووصول محمي بقواعد أمان."],
      ["الإحصائيات والإعلانات", "تحسب الواجهة عدد الزيارات دون التعرّف على الأشخاص. إذا فعّلت البائعة بكسل فيسبوك، قد تستلم Meta معلومات تصفّح من واجهتها لقياس إعلاناتها."],
      ["مدة الاحتفاظ", "نحتفظ بالبيانات طالما حساب البائعة فعّال، ثم تُحذف عند الطلب أو عند إغلاق الحساب."],
      ["حقوقك", "يحق لأي شخص طلب الاطلاع على بياناته أو تصحيحها أو حذفها بمراسلتنا على البريد الإلكتروني أسفل الصفحة. ويمكن للزبونة أيضاً التواصل مع البائعة مباشرة."],
      ["التواصل", "لأي سؤال عن الخصوصية، راسلينا على البريد الإلكتروني أسفل الصفحة."]]]
  }
};
function legalLinks() { return `<a href="${esc(legalUrl("terms"))}">${esc(t("lgTerms"))}</a> · <a href="${esc(legalUrl("privacy"))}">${esc(t("lgPrivacy"))}</a>`; }
function renderLegal() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("fab").hidden = true;
  const L = (LEGAL[lang] || LEGAL.fr)[LEGAL_PAGE], other = LEGAL_PAGE === "terms" ? "privacy" : "terms";
  $("app").innerHTML = `<div class="legal"><header class="lp-nav"><a class="logo" href="${esc(location.pathname)}" style="text-decoration:none;color:inherit">Daftar<b>.</b></a><span class="spacer"></span>${langSwitch()}</header>
    <article class="card legaltxt"><h1>${esc(L[0])}</h1><small class="muted">${esc(t("lgUpdated"))} : ${esc(new Date(2026, 9, 1).toLocaleDateString(LOCALE[lang], {day:"numeric", month:"long", year:"numeric"}))}</small>
      ${L[1].map(([h, p], i) => `<h2>${i + 1}. ${esc(h)}</h2><p>${esc(p)}</p>`).join("")}</article>
    <p class="powered"><a href="${esc(legalUrl(other))}">${esc(t(other === "terms" ? "lgTerms" : "lgPrivacy"))}</a>${CFG.SUPPORT_EMAIL ? ` · <span dir="ltr">${esc(CFG.SUPPORT_EMAIL)}</span>` : ""}</p></div>`;
  document.title = L[0] + " – Daftar";
}

/* ---- centre d'aide */
const HELP = ["hp1", "hp2", "hp3", "hp4", "hp5", "hp6", "hp7", "hp8"];
function renderHelp() {
  $("toolbar").innerHTML = "";
  const wa = waNumber(CFG.SUPPORT_WHATSAPP || ""), em = CFG.SUPPORT_EMAIL;
  const q = (S.hq || "").toLowerCase();
  const items = HELP.filter(k => !q || (t(k + "q") + " " + t(k + "a")).toLowerCase().includes(q));
  $("list").innerHTML = `<section class="card helphero"><span class="eic">${ico("help", 30)}</span><div><b>${esc(t("hpTitle"))}</b><p class="muted">${esc(t("hpSub"))}</p></div></section>
    <div class="vsearch">${ico("search", 18)}<input id="hq" type="search" placeholder="${esc(t("hpSearch"))}" value="${esc(S.hq || "")}"></div>
    <section class="lp-faq helpfaq">${items.map(k => `<details><summary>${esc(t(k + "q"))}</summary><p>${esc(t(k + "a"))}</p></details>`).join("") || `<p class="muted">${esc(t("eNoMatchT"))}</p>`}</section>
    <section class="card"><h3 class="sec">${esc(t("hpContact"))}</h3><p class="muted">${esc(t("hpContactX"))}</p>
      <div class="actions" style="border:0;padding:0">${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent("Daftar — " + ((S.profile || {}).shop_name || ""))}" target="_blank" rel="noopener">${ico("wa", 17)}WhatsApp</a>` : ""}
        ${em ? `<a class="btn" href="mailto:${esc(em)}?subject=${encodeURIComponent("Daftar — " + ((S.profile || {}).shop_name || ""))}">✉️ ${esc(em)}</a>` : ""}</div></section>
    <p class="powered">${legalLinks()}</p>`;
  const hq = $("hq"); hq.addEventListener("input", e => { S.hq = e.target.value; const pos = e.target.selectionStart; renderHelp(); const el = $("hq"); el.focus(); try { el.setSelectionRange(pos, pos); } catch (x) {} });
}

/* ---- dépenses */
const EXP_CATS = [["stock", "🧺"], ["packaging", "📦"], ["ads", "📣"], ["delivery", "🚚"], ["subscription", "🧾"], ["tools", "🛠️"], ["other", "➕"]];
async function loadExpenses() {
  S.expenses = {loading:true, rows:[]};
  const r = await sb.from("expenses").select("*").eq("seller_id", S.shopId).order("day", {ascending:false}).limit(2000);
  S.expenses = r.error ? {err:true, rows:[]} : {rows:(r.data || []).slice().sort((a, b) => String(b.day).localeCompare(String(a.day)) || String(b.created_at).localeCompare(String(a.created_at)))};
  if (S.tab === "expenses" || S.tab === "dash") render();
}
function expIn(from, to) { return ((S.expenses && S.expenses.rows) || []).filter(e => { const d = new Date(e.day + "T00:00:00"); return d >= from && d < to; }); }
function renderExpenses() {
  if (!S.expenses) loadExpenses();
  const m = S.expMonth || nowMonth();
  const shift = d => { const [y, mo] = m.split("-").map(Number); const x = new Date(y, mo - 1 + d, 1); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0"); };
  $("toolbar").innerHTML = `<div class="monthnav"><button type="button" class="btn ghost icon" data-act="exp-m" data-v="${shift(-1)}" aria-label="‹">${ico("back", 18)}</button>
    <b>${esc(new Date(m + "-01T00:00:00").toLocaleDateString(LOCALE[lang], {month:"long", year:"numeric"}))}</b>
    <button type="button" class="btn ghost icon" data-act="exp-m" data-v="${shift(1)}" aria-label="›">${ico("chev", 18)}</button></div><span class="spacer"></span>
    <button type="button" class="btn primary" data-act="exp-new">${ico("plus", 18)}${esc(t("exNew"))}</button>`;
  if (!S.expenses || S.expenses.loading) { $("list").innerHTML = skel(); return; }
  if (S.expenses.err) { $("list").innerHTML = `<div class="banner warn">${esc(t("exNoTable"))}</div>`; return; }
  const [y, mo] = m.split("-").map(Number), from = new Date(y, mo - 1, 1), to = new Date(y, mo, 1);
  const rows = expIn(from, to), tot = rows.reduce((a, e) => a + +e.amount, 0), st = dashStats(from, to), net = st.profit - tot;
  const byCat = EXP_CATS.map(([k, e]) => [k, e, rows.filter(r => r.category === k).reduce((a, r) => a + +r.amount, 0)]).filter(x => x[2] > 0).sort((a, b) => b[2] - a[2]);
  $("list").innerHTML = `<div class="dkpis three">
      <div class="dk"><span class="l">${esc(t("dProfit"))}</span><span class="v num">${money(st.profit)} <small>${esc(t("cur"))}</small></span><small class="muted">${esc(t("exGrossX"))}</small></div>
      <div class="dk"><span class="l">${esc(t("exTotal"))}</span><span class="v num neg">−${money(tot)} <small>${esc(t("cur"))}</small></span><small class="muted">${rows.length} ${esc(t("exN"))}</small></div>
      <div class="dk main"><span class="l">${esc(t("exNet"))}</span><span class="v num">${money(net)} <small>${esc(t("cur"))}</small></span><small class="muted">${esc(t("exNetX"))}</small></div></div>
    ${byCat.length ? `<section class="card"><h3 class="sec">${esc(t("exByCat"))}</h3><div class="rank">${byCat.map(([k, e, v]) => `<div class="rrow"><span class="rn">${e}</span><span class="rl"><b>${esc(t("ex_" + k))}</b><span class="rbar"><i style="width:${Math.max(4, v / byCat[0][2] * 100).toFixed(0)}%"></i></span></span><span class="rq num">${Math.round(v / tot * 100)}%</span><b class="rv num">${money(v)}</b></div>`).join("")}</div></section>` : ""}
    ${rows.length ? `<div class="list">${rows.map(e => `<article class="exrow" data-act="exp-edit" data-id="${e.id}" role="button" tabindex="0"><span class="exi">${(EXP_CATS.find(c => c[0] === e.category) || ["", "➕"])[1]}</span>
        <span class="exl"><b>${esc(e.label || t("ex_" + e.category))}</b><small class="muted">${esc(t("ex_" + e.category))} · ${esc(fmtShort(e.day))}</small></span><b class="num neg">−${money(e.amount)}</b></article>`).join("")}</div>`
      : emptyBox("cash", t("exEmptyT"), t("exEmptyX"), `<button type="button" class="btn primary" data-act="exp-new">${ico("plus", 18)}${esc(t("exNew"))}</button>`)}`;
}
let EX = null;
function openExpense(id) {
  const e = id ? S.expenses.rows.find(x => x.id === id) : null;
  EX = e ? {id:e.id, day:e.day, category:e.category, label:e.label, amount:String(+e.amount), err:"", confirm:false} : {id:null, day:isoDay(new Date()), category:"stock", label:"", amount:"", err:"", confirm:false};
  renderExpForm();
}
function renderExpForm() {
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><form class="sheet" id="exform" novalidate>
    <h2>${esc(t(EX.id ? "exEdit" : "exNew"))}</h2>
    <div class="field"><span class="lbl">${esc(t("exCat"))}</span><div class="excats">${EXP_CATS.map(([k, e]) => `<button type="button" data-act="exp-cat" data-v="${k}" aria-pressed="${EX.category === k}"><span>${e}</span>${esc(t("ex_" + k))}</button>`).join("")}</div></div>
    <div class="grid2"><div class="field"><label for="ex-amt">${esc(t("exAmount"))} (${esc(t("cur"))})</label><input id="ex-amt" type="number" min="0" step="0.001" inputmode="decimal" class="num" value="${esc(EX.amount)}"></div>
      <div class="field"><label for="ex-day">${esc(t("exDay"))}</label><input id="ex-day" type="date" value="${esc(EX.day)}"></div></div>
    <div class="field"><label for="ex-lbl">${esc(t("exLabel"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="ex-lbl" maxlength="120" value="${esc(EX.label)}" placeholder="${esc(t("exLabelPh"))}"></div>
    ${EX.err ? `<div class="err">${esc(EX.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0">${EX.id ? (EX.confirm ? `<span class="confirm">${esc(t("exDelQ"))} <button type="button" class="btn danger" data-act="exp-del-yes">${esc(t("yes"))}</button><button type="button" class="btn ghost" data-act="exp-del-no">${esc(t("no"))}</button></span>` : `<button type="button" class="btn ghost" data-act="exp-del">${ico("trash", 16)}</button>`) : ""}
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><button type="submit" class="btn primary">${esc(t("save"))}</button></div></form></div>`;
  const f = $("exform");
  f.addEventListener("input", e => { const m = {"ex-amt":"amount", "ex-day":"day", "ex-lbl":"label"}[e.target.id]; if (m) EX[m] = e.target.value; });
  f.addEventListener("submit", async e => { e.preventDefault();
    const amt = Math.round((parseFloat(EX.amount) || 0) * 1000) / 1000;
    if (!(amt > 0)) { EX.err = t("exErrAmt"); renderExpForm(); return; }
    const body = {day:EX.day || isoDay(new Date()), category:EX.category, label:EX.label.trim().slice(0, 120), amount:amt};
    const r = EX.id ? await sb.from("expenses").update(body).eq("id", EX.id).select().single() : await sb.from("expenses").insert(body).select().single();
    if (r.error) { EX.err = t("err") + " [" + r.error.message + "]"; renderExpForm(); return; }
    upsertLocal(S.expenses.rows, r.data); S.expenses.rows.sort((a, b) => String(b.day).localeCompare(String(a.day))); S.expMonth = String(body.day).slice(0, 7);
    closeModal(); EX = null; toast(t("exSaved")); render(); });
}

/* ------------------------------------------------------------------ carte bancaire, transporteurs, étiquettes */
async function startCardPay(token) {
  toast(t("cardOpening"));
  try {
    const r = await sb.functions.invoke(CFG.PAY_FN || "pay-card", {body:{token}});
    if (r.error || !r.data || !r.data.url) throw r.error || new Error((r.data && r.data.error) || "no_url");
    location.href = r.data.url;
  } catch (e) { console.error(e); toast(t("cardErr")); }
}
const SHIPCO = [["aramex", "Aramex", r => "https://www.aramex.com/jo/en/track/results?ShipmentNumber=" + encodeURIComponent(r)], ["smsa", "SMSA Express", r => "https://www.smsaexpress.com/trackingdetails?tracknumbers=" + encodeURIComponent(r)],
  ["dhl", "DHL", r => "https://www.dhl.com/jo-en/home/tracking/tracking-express.html?submit=1&tracking-id=" + encodeURIComponent(r)], ["jpost", "البريد الأردني · Jordan Post", null], ["other", "", null]];
const shipName = k => { const c = SHIPCO.find(x => x[0] === k); return c ? (c[1] || t("shipOther")) : (k || t("shipOther")); };
const shipLink = o => { const c = SHIPCO.find(x => x[0] === o.ship_company); return c && c[2] && o.ship_ref ? c[2](o.ship_ref) : ""; };
function shipCard(o) {
  return `<div class="shipedit"><span class="lbl">📦 ${esc(t("shipSec"))}</span><div class="grid2">
    <select id="sh-co-${o.id}"><option value="">${esc(t("shipNone"))}</option>${SHIPCO.map(([k]) => `<option value="${k}" ${o.ship_company === k ? "selected" : ""}>${esc(shipName(k))}</option>`).join("")}</select>
    <input id="sh-ref-${o.id}" dir="ltr" maxlength="60" placeholder="${esc(t("shipRef"))}" value="${esc(o.ship_ref || "")}"></div>
    <div class="row2"><button type="button" class="btn sm" data-act="ship-save" data-id="${o.id}">${esc(t("save"))}</button>${shipLink(o) ? `<a class="btn sm" href="${esc(shipLink(o))}" target="_blank" rel="noopener">${esc(t("shipTrack"))} ↗</a>` : ""}</div></div>`;
}
function courierRows() { return S.orders.filter(o => o.status === "pending" || o.status === "shipping"); }
function openCourier() {
  const n = courierRows().length;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="sheet">
    <h2>📦 ${esc(t("crTitle"))}</h2><p class="muted">${esc(t("crHint"))}</p>
    <div class="kv"><span>${esc(t("crCount"))}</span><b class="num">${n}</b></div>
    <div class="crbtns"><button type="button" class="btn" data-act="cr-csv" ${n ? "" : "disabled"}>📊 ${esc(t("crCsv"))}</button><button type="button" class="btn primary" data-act="cr-labels" ${n ? "" : "disabled"}>🏷️ ${esc(t("crLabels"))}</button></div>
    <small class="hint">${esc(t("crApi"))}</small>
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("bcClose"))}</button></div></div></div>`;
}
function courierCsv() {
  const P = S.profile || {};
  const head = ["Reference", "Consignee", "Phone", "City", "Area", "Address", "COD (JOD)", "Pieces", "Description", "Due date", "Time slot", "Notes", "Shipper"];
  const rows = courierRows().map(o => { const [city, area] = String(o.area || "").split(" – ");
    return ["#" + o.no, o.customer_name, o.phone, city || "", area || "", o.address || "", o.paid ? "0" : String(orderTotal(o)), (o.items || []).reduce((a, i) => a + (+i.qty || 0), 0),
      (o.items || []).map(i => i.name + " x" + i.qty).join(" | "), o.due_date || "", o.time_slot || "", o.note || "", P.shop_name || ""]; });
  downloadCsv([head].concat(rows), "daftar-transporteur-");
}
function printGift(o) {
  const P = S.profile || {}, g = o.gift || {};
  printArea(`<div class="gprint" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="gcard">
      ${P.logo_url ? `<img src="${esc(P.logo_url)}" alt="">` : ""}<span class="gbow">🎁</span>
      ${g.to ? `<p class="gto">${esc(t("giftFor"))} <b>${esc(g.to)}</b></p>` : ""}
      ${g.msg ? `<p class="gmsg">${esc(g.msg)}</p>` : ""}<p class="gshop">${esc(P.shop_name || "")}</p></div>
    <div class="gslip"><b>${esc(t("giftSlip"))} · #${esc(o.no)}</b>${(o.items || []).map(i => `<div>${esc(i.name)} × ${esc(i.qty)}</div>`).join("")}</div></div>`);
}
function printLabels() {
  const P = S.profile || {};
  const html = `<div class="labels" dir="${lang === "ar" ? "rtl" : "ltr"}">${courierRows().map(o => `<div class="lbl1">
      <div class="lh"><b>${esc(P.shop_name || "Daftar")}</b><span class="no">#${esc(o.no)}</span></div>
      <div class="lto"><small>${esc(t("rcTo"))}</small><b>${esc(o.customer_name)}</b><span dir="ltr">${esc(o.phone)}</span><span>${esc([o.area, o.address].filter(Boolean).join(" — "))}</span></div>
      <div class="lf"><span>${(o.items || []).reduce((a, i) => a + (+i.qty || 0), 0)} ${esc(t("crPcs"))}${o.due_date ? " · " + esc(fmtDue(o.due_date)) : ""}${o.time_slot ? " · " + esc(o.time_slot) : ""}</span>
        <b class="cod">${o.paid ? esc(t("payPaid")) + " ✓" : esc(t("crCod")) + " " + money(orderTotal(o)) + " " + esc(t("cur"))}</b></div>
      ${o.ship_ref ? `<div class="lref">${esc(shipName(o.ship_company))} · <b dir="ltr">${esc(o.ship_ref)}</b></div>` : ""}</div>`).join("")}</div>`;
  let box = document.getElementById("printarea");
  if (!box) { box = document.createElement("div"); box.id = "printarea"; document.body.appendChild(box); }
  box.innerHTML = html; document.body.classList.add("printing");
  const done = () => { document.body.classList.remove("printing"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done); setTimeout(() => { window.print(); setTimeout(done, 1500); }, 80);
}
function cardCard() {
  const P = S.profile || {}, st = S.cardStatus;
  if (st === undefined) { S.cardStatus = null; sb.rpc("my_card_status").then(r => { S.cardStatus = (!r.error && r.data) || {has_key:false, err:!!r.error}; if (S.tab === "space") render(); }); }
  const has = st && st.has_key;
  return `<section class="card cardset"><h3 class="sec">💳 ${esc(t("cardSec"))}</h3><small class="hint">${esc(t("cardHint"))}</small>
    <label class="check"><input type="checkbox" id="cd-on" ${P.card_enabled ? "checked" : ""}> ${esc(t("cardOn"))}</label>
    <div class="grid2"><div class="field"><label for="cd-prof">${esc(t("cardProfile"))}</label><input id="cd-prof" name="pt-profile-id" autocomplete="off" data-lpignore="true" dir="ltr" inputmode="numeric" maxlength="12" value="${esc(P.paytabs_profile || "")}" placeholder="123456"></div>
      <div class="field"><label for="cd-key">${esc(t("cardKey"))}</label><input id="cd-key" name="pt-server-key" type="password" dir="ltr" autocomplete="new-password" data-lpignore="true" readonly onpointerdown="this.removeAttribute('readonly')" onfocus="this.removeAttribute('readonly')" maxlength="200" placeholder="${esc(has ? "•••••••• " + t("cardKeySaved") : "S..........")}"></div></div>
    <small class="hint">🔒 ${esc(t("cardKeyHint"))}</small>
    ${P.card_enabled && !(has && P.paytabs_profile) ? `<div class="banner warn">${esc(t("cardIncomplete"))}</div>` : ""}
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button type="button" class="btn primary" data-act="cd-save">${esc(t("save"))}</button></div></section>`;
}
/* ------------------------------------------------------------------ vitrine (mini-site public) */
const THEMES = ["#9B2C47", "#D63F7A", "#E2583E", "#D9822B", "#8A5A2B", "#2C7A4F", "#0E8C7F", "#2459A6", "#6A3FB5", "#1D2522"];
function applyTheme(c) {
  const r = document.documentElement.style;
  if (c && /^#[0-9A-Fa-f]{6}$/.test(c)) { r.setProperty("--accent", c); r.setProperty("--accent-soft", `color-mix(in srgb, ${c} 13%, var(--surface))`); r.setProperty("--accent-ink", "#fff"); }
  else { r.removeProperty("--accent"); r.removeProperty("--accent-soft"); r.removeProperty("--accent-ink"); }
}
const pImgs = p => [p.image_url].concat(Array.isArray(p.images) ? p.images : []).filter(Boolean);
const promoPct = p => p.compare_price != null && +p.compare_price > +p.price && +p.price >= 0 ? Math.round((1 - +p.price / +p.compare_price) * 100) : 0;
const prodUrl = id => shopUrl(SHOP_SLUG) + "?p=" + encodeURIComponent(id);
// référencement : titre, description, lien canonique et données structurées (schema.org) pour Google
function setSeo(title, desc, url, ld) {
  document.title = title;
  const meta = (sel, attr, key, val) => { let m = document.head.querySelector(sel); if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); } m.setAttribute("content", val); };
  meta('meta[name="description"]', "name", "description", desc);
  meta('meta[property="og:title"]', "property", "og:title", title); meta('meta[property="og:description"]', "property", "og:description", desc); meta('meta[property="og:url"]', "property", "og:url", url);
  let c = document.head.querySelector('link[rel="canonical"]'); if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); } c.href = url;
  let j = document.getElementById("ld-json"); if (!j) { j = document.createElement("script"); j.type = "application/ld+json"; j.id = "ld-json"; document.head.appendChild(j); }
  j.textContent = JSON.stringify(ld);
}
function ldProduct(p, sh) {
  const so = p.stock === 0 || (hasVar(p) && p.variants.every(v => !v.avail));
  return {"@context":"https://schema.org", "@type":"Product", name:p.name, description:p.description || p.name, image:pImgs(p), sku:p.id, category:p.category || undefined,
    brand:{"@type":"Brand", name:sh.name},
    offers:{"@type":"Offer", price:(+p.price).toFixed(3), priceCurrency:"JOD", url:prodUrl(p.id), seller:{"@type":"Organization", name:sh.name},
      availability:"https://schema.org/" + (so ? "OutOfStock" : isPre(p) ? "PreOrder" : "InStock")},
    ...(sh.rating && sh.rating.n ? {aggregateRating:{"@type":"AggregateRating", ratingValue:sh.rating.avg, reviewCount:sh.rating.n}} : {})};
}
function seoShop() {
  const sh = PUB.shop; if (!sh) return;
  const desc = (sh.about || "").trim() || `${sh.name} — ${PUB.products.slice(0, 4).map(p => p.name).join("، ")}`;
  setSeo(sh.name + " – Daftar", desc.slice(0, 160), shopUrl(SHOP_SLUG), {"@context":"https://schema.org", "@type":"Store", name:sh.name, url:shopUrl(SHOP_SLUG), image:sh.logo || sh.cover || undefined,
    description:desc.slice(0, 300), telephone:sh.whatsapp || undefined, address:{"@type":"PostalAddress", addressCountry:"JO"}, currenciesAccepted:"JOD",
    sameAs:[socialUrl(sh.instagram, "ig"), socialUrl(sh.facebook, "fb"), socialUrl(sh.tiktok, "tt")].filter(Boolean),
    ...(sh.rating && sh.rating.n ? {aggregateRating:{"@type":"AggregateRating", ratingValue:sh.rating.avg, reviewCount:sh.rating.n}} : {}),
    makesOffer:PUB.products.slice(0, 30).map(p => ({"@type":"Offer", price:(+p.price).toFixed(3), priceCurrency:"JOD", url:prodUrl(p.id), itemOffered:{"@type":"Product", name:p.name, image:pImgs(p)[0] || undefined}}))});
}
const todayIso = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const isPre = p => !!p.preorder_on && p.preorder_on > todayIso();
const tierList = p => (Array.isArray(p.tiers) ? p.tiers : []).filter(x => +x.q >= 2).sort((a, b) => a.q - b.q);
// réduction par pièce selon la quantité totale du produit dans le panier
function tierDelta(p, qty) { const tt = tierList(p).filter(x => +x.q <= qty); return tt.length ? Math.max(0, +p.price - +tt[tt.length - 1].p) : 0; }
function prodBadges(p) {
  return (isPre(p) ? `<span class="vb pre">${esc(t("bPre"))}</span>` : "") + (p.sale_until ? `<span class="vb until">⏳ ${esc(t("bUntil"))} ${esc(fmtDayShort(p.sale_until))}</span>` : "")
    + (tierList(p).length ? `<span class="vb pack">📦 ${esc(t("bPack"))}</span>` : "") + (p.video_url ? `<span class="vb vid">▶</span>` : "");
}
const fmtDayShort = d => new Date(d + "T12:00:00").toLocaleDateString(LOCALE[lang], {day:"numeric", month:"short"});
// vidéo : lien YouTube / TikTok / Instagram / Facebook -> lecteur intégré
function videoEmbed(u) {
  u = String(u || "").trim(); let m;
  if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,20})/))) return {src:"https://www.youtube-nocookie.com/embed/" + m[1], tall:/shorts\//.test(u)};
  if ((m = u.match(/tiktok\.com\/.*\/video\/(\d{6,25})/))) return {src:"https://www.tiktok.com/embed/v2/" + m[1], tall:true};
  if ((m = u.match(/instagram\.com\/(p|reel|reels|tv)\/([\w-]{4,40})/))) return {src:"https://www.instagram.com/" + (m[1] === "p" ? "p" : "reel") + "/" + m[2] + "/embed", tall:true};
  if (/facebook\.com|fb\.watch/.test(u)) return {src:"https://www.facebook.com/plugins/video.php?show_text=false&href=" + encodeURIComponent(u), tall:false};
  return null;
}
function videoBlock(p) {
  if (!p.video_url) return ""; const v = videoEmbed(p.video_url);
  return v ? `<div class="pv-video ${v.tall ? "tall" : ""}"><iframe src="${esc(v.src)}" title="${esc(t("watchVideo"))}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
    : `<a class="btn" href="${esc(p.video_url)}" target="_blank" rel="noopener">▶ ${esc(t("watchVideo"))}</a>`;
}
function pubHero(sh) {
  if (sh.style === "bold") return pubHeroBold(sh);
  const fb = socialUrl(sh.facebook, "fb"), ig = socialUrl(sh.instagram, "ig"), wa = waNumber(sh.whatsapp);
  const dopts = Array.isArray(sh.delivery_options) ? sh.delivery_options : [];
  const fees = dopts.length ? dopts.map(d => +d.p || 0) : [+sh.delivery_fee || 0], minFee = Math.min(...fees);
  const info = [
    sh.free_delivery_min != null ? `🎁 ${esc(t("pubFreeFrom").replace(/^🎁\s*/, ""))} <b class="num">${money(sh.free_delivery_min)} ${esc(t("cur"))}</b>` : `🚚 ${esc(t("pubDeliv"))} ${minFee ? `${esc(t("pubFrom2"))} <b class="num">${money(minFee)} ${esc(t("cur"))}</b>` : `<b>${esc(t("freeDelivery"))}</b>`}`,
    sh.rating && sh.rating.n ? `<a href="#revs" data-act="scroll-to" data-v="revs" class="rvchip">⭐ <b class="num">${esc(sh.rating.avg)}</b> <span class="num">(${sh.rating.n})</span></a>` : "",
    sh.min_order != null && +sh.min_order > 0 ? `🧾 ${esc(t("pubMin"))} <b class="num">${money(sh.min_order)} ${esc(t("cur"))}</b>` : "",
    Array.isArray(sh.free_zones) && sh.free_zones.length ? `📍 ${esc(t("pubZones"))}` : "",
    sh.loyalty ? `💝 ${esc(t("loyChip").replace("{r}", loyTxt(sh.loyalty)).replace("{n}", sh.loyalty.n))}` : "",
    `💵 ${esc(t("pubCodOk"))}`, sh.cliq ? `📲 ${esc(t("pubCliqOk"))}` : "", PUB.products.length ? `🛍️ <b class="num">${PUB.products.length}</b> ${esc(t("pubProductsN"))}` : ""].filter(Boolean);
  return `<section class="hero">
    <div class="hero-cover">${sh.cover ? `<img src="${esc(sh.cover)}" alt="">` : `<span class="hero-pattern"></span>`}<div class="hero-top">${langSwitch()}</div></div>
    <div class="hero-body">
      <div class="hero-logo">${sh.logo ? `<img src="${esc(sh.logo)}" alt="">` : `<span>${esc((sh.name || "D").trim().charAt(0))}</span>`}</div>
      <h1>${esc(sh.name)}</h1><p class="pubslogan">✨ ${esc(t("pubSlogan"))}</p>
      ${sh.about ? `<p class="hero-about">${esc(sh.about)}</p>` : ""}
      <div class="hero-btns">
        ${wa ? `<a class="hb wa" href="https://wa.me/${wa}?text=${encodeURIComponent("مرحباً " + (sh.name || ""))}" target="_blank" rel="noopener">${ico("wa", 18)}<span>WhatsApp</span></a>` : ""}
        ${ig ? `<a class="hb ig" href="${esc(ig)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg><span>Instagram</span></a>` : ""}
        ${fb ? `<a class="hb fb" href="${esc(fb)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg><span>Facebook</span></a>` : ""}${ttBtn(sh)}
        <button type="button" class="hb" data-act="pub-share">${ico("share", 18)}<span>${esc(t("pubShare"))}</span></button></div>
      <div class="hero-info">${info.map(x => `<span>${x}</span>`).join("")}</div>
    </div></section>
    ${myTracks(SHOP_SLUG).length ? `<div class="mytrk"><b>${esc(t("trkMine"))} :</b> ${myTracks(SHOP_SLUG).slice(0, 4).map(x => `<a href="${esc(trackUrl(x.t))}" class="chip">#${esc(x.no)}</a>`).join("")}</div>` : ""}`;
}
function pubSocial(sh) {
  const fb = socialUrl(sh.facebook, "fb"), ig = socialUrl(sh.instagram, "ig"), wa = waNumber(sh.whatsapp);
  return `${wa ? `<a class="hb wa" href="https://wa.me/${wa}?text=${encodeURIComponent("مرحباً " + (sh.name || ""))}" target="_blank" rel="noopener">${ico("wa", 18)}<span>WhatsApp</span></a>` : ""}
    ${ig ? `<a class="hb ig" href="${esc(ig)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg><span>Instagram</span></a>` : ""}
    ${fb ? `<a class="hb fb" href="${esc(fb)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg><span>Facebook</span></a>` : ""}${ttBtn(sh)}
    <button type="button" class="hb" data-act="pub-share">${ico("share", 18)}<span>${esc(t("pubShare"))}</span></button>`;
}
function pubHeroBold(sh) {
  const feat = PUB.products.find(p => pImgs(p).length && promoPct(p)) || PUB.products.find(p => pImgs(p).length);
  const img = sh.cover || (feat ? pImgs(feat)[0] : "");
  const words = String(sh.name || "").trim().split(/\s+/);
  return `<section class="mag">
    <div class="mag-top"><div class="mag-brand">${sh.logo ? `<img src="${esc(sh.logo)}" alt="">` : `<span>${esc((sh.name || "D").trim().charAt(0))}</span>`}<b>${esc(sh.name)}</b></div>${langSwitch()}</div>
    <div class="mag-grid">
      <div class="mag-copy"><h1 class="mag-title">${words.map(w => `<span>${esc(w)}</span>`).join(" ")}<i>.</i></h1>
        <p class="mag-sl">✨ ${esc(t("pubSlogan"))}</p>
        ${sh.about ? `<p class="mag-about">${esc(sh.about)}</p>` : ""}
        <a class="mag-cta" href="#vcat" data-act="scroll-to" data-v="vcat">${esc(t("pubShopNow"))} ↓</a>
        <div class="hero-btns">${pubSocial(sh)}</div></div>
      <div class="mag-img">${img ? `<img src="${esc(img)}" alt="">` : `<span class="hero-pattern"></span>`}
        ${feat && promoPct(feat) ? `<span class="mag-sticker">−${promoPct(feat)}%</span>` : ""}</div>
    </div></section>
    ${myTracks(SHOP_SLUG).length ? `<div class="mytrk"><b>${esc(t("trkMine"))} :</b> ${myTracks(SHOP_SLUG).slice(0, 4).map(x => `<a href="${esc(trackUrl(x.t))}" class="chip">#${esc(x.no)}</a>`).join("")}</div>` : ""}`;
}
function vCard(p) {
  const o = hasOpts(p), q = o ? pubLines().filter(l => l.pid === p.id).reduce((a, l) => a + l.qty, 0) : (PUB.qty[p.id] || 0);
  const so = p.stock === 0 || (hasVar(p) && p.variants.every(v => !v.avail)), left = hasVar(p) ? p.variants.reduce((a, v) => a + varLeft(v), 0) : prodLeft(p);
  const pc = promoPct(p), imgs = pImgs(p), from = o && (p.options || []).some(g => g.c.some(c => +c.p));
  return `<article class="vcard ${q ? "picked" : ""} ${so ? "soldout" : ""}" data-act="pub-view" data-id="${p.id}" role="button" tabindex="0" aria-label="${esc(p.name)}">
    <div class="vimg">${imgs[0] ? `<img src="${esc(imgs[0])}" alt="" loading="lazy">` : `<span class="vph">${esc((p.name || "?").slice(0, 1))}</span>`}
      <div class="vbadges">${so ? `<span class="vb out">${esc(t("outOfStock"))}</span>` : ""}${!so && pc ? `<span class="vb promo">−${pc}%</span>` : ""}${!so && p.is_new ? `<span class="vb new">${esc(t("pubNew"))}</span>` : ""}${so ? "" : prodBadges(p)}</div>
      ${imgs.length > 1 ? `<span class="vcount">${ico("products", 13)} ${imgs.length}</span>` : ""}
      ${q && o ? `<span class="vq num">${q}</span>` : ""}
      ${q && !o && !so ? `<div class="vstep" role="group"><button type="button" data-act="pub-qty" data-id="${p.id}" data-d="-1" aria-label="-">−</button><span class="num">${q}</span><button type="button" data-act="pub-qty" data-id="${p.id}" data-d="1" aria-label="+" ${left <= 0 ? "disabled" : ""}>+</button></div>` : ""}</div>
    <div class="vbody"><h3>${esc(p.name)}</h3>
      <div class="vprice"><b class="num">${from ? `<small>${esc(t("pubFrom"))}</small> ` : ""}${money(p.price)} <small>${esc(t("cur"))}</small></b>${pc ? `<s class="num">${money(p.compare_price)}</s>` : ""}</div></div>
    ${so || (PUB.shop && PUB.shop.vacation_until) ? "" : o ? `<button type="button" class="vadd" data-act="pub-opt" data-id="${p.id}" ${left <= 0 ? "disabled" : ""} aria-label="${esc(t("pubChoose"))}">${ico("plus", 20)}</button>`
      : q ? ""
      : `<button type="button" class="vadd" data-act="pub-qty" data-id="${p.id}" data-d="1" ${left <= 0 ? "disabled" : ""} aria-label="+">${ico("plus", 20)}</button>`}
  </article>`;
}
const nextDay = iso => { const d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
function pubCatalog() {
  const sh = PUB.shop || {};
  const vb = sh.vacation_until ? `<div class="vacbanner">🌴 <span><b>${esc(t("vacTitle"))}</b> — ${esc(sh.vacation_msg || t("vacDefault"))} · ${esc(t("vacBack"))} <b>${esc(fmtDue(nextDay(sh.vacation_until)))}</b></span></div>` : "";
  return vb + pubCatalog0();
}
function pubCatalog0() {
  if (!PUB.products.length) return emptyBox("products", t("pubEmpty"), "");
  const cats = [...new Set(PUB.products.map(p => p.category || ""))], hasCats = cats.some(Boolean), pq = (PUB.pq || "").trim().toLowerCase();
  const shown = PUB.products.filter(p => (!PUB.cat || (PUB.cat === "__promo" ? promoPct(p) > 0 : PUB.cat === "__new" ? p.is_new : (p.category || "") === PUB.cat)) && (!pq || [p.name, p.description, p.category].join(" ").toLowerCase().includes(pq)));
  const hasPromo = PUB.products.some(p => promoPct(p)), hasNew = PUB.products.some(p => p.is_new);
  const special = !PUB.cat || PUB.cat.startsWith("__");
  const groups = hasCats && !PUB.cat && !pq ? cats.slice().sort((a, b) => a ? (b ? 0 : -1) : 1).map(c => [c, shown.filter(p => (p.category || "") === c)]) : [[null, shown]];
  const chip = (v, l) => `<button type="button" class="chip" data-act="pub-cat" data-v="${esc(v)}" aria-pressed="${(PUB.cat || "") === v}">${l}</button>`;
  const bar = `<div class="vbar"><div class="vsearch">${ico("search", 18)}<input id="pub-q" type="search" placeholder="${esc(t("pubSearch"))}" value="${esc(PUB.pq || "")}"></div>
    ${hasCats || hasPromo || hasNew ? `<div class="chips catchips">${chip("", esc(t("catAll")))}${hasPromo ? chip("__promo", "🏷️ " + esc(t("pubPromoB"))) : ""}${hasNew ? chip("__new", "✨ " + esc(t("pubNew"))) : ""}${cats.filter(Boolean).map(c => chip(c, esc(c))).join("")}</div>` : ""}</div>`;
  return `<h2 class="vtitle" id="vcat">${esc(t("pubCatalog"))}</h2>` + bar + (shown.length ? groups.filter(([, ps]) => ps.length).map(([c, ps]) => `${c !== null && hasCats && special ? `<h3 class="catttl">${esc(c || t("catOther"))}</h3>` : ""}<div class="vgrid">${ps.map(vCard).join("")}</div>`).join("")
    : emptyBox("search", t("pubNoMatch"), ""));
}
let PV = null;
function openPubView(id) { const p = PUB.products.find(x => x.id === id); if (!p) return; PV = {id, i:0}; renderPubView();
  setSeo(p.name + " – " + PUB.shop.name, (p.description || p.name + " — " + money(p.price) + " " + t("cur")).slice(0, 160), prodUrl(p.id), ldProduct(p, PUB.shop)); fbqT("ViewContent", {content_ids:[id], content_name:p.name, content_type:"product", value:+p.price}); }
function renderPubView() {
  const p = PUB.products.find(x => x.id === PV.id); if (!p) { closeModal(); return; }
  const imgs = pImgs(p), o = hasOpts(p), q = o ? pubLines().filter(l => l.pid === p.id).reduce((a, l) => a + l.qty, 0) : (PUB.qty[p.id] || 0);
  const so = p.stock === 0 || (hasVar(p) && p.variants.every(v => !v.avail)), left = hasVar(p) ? p.variants.reduce((a, v) => a + varLeft(v), 0) : prodLeft(p), pc = promoPct(p);
  const sh = PUB.shop, dopts = Array.isArray(sh.delivery_options) ? sh.delivery_options : [];
  const share = `${p.name} — ${money(p.price)} ${t("cur")}\n${prodUrl(p.id)}`;
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="sheet pview" role="dialog" aria-label="${esc(p.name)}">
    <button type="button" class="pv-x" data-act="close" aria-label="×">×</button>
    <div class="pv-gal" id="pv-gal">${imgs.length ? imgs.map(u => `<div class="pv-slide"><img src="${esc(u)}" alt="${esc(p.name)}"></div>`).join("") : `<div class="pv-slide ph"><span>${esc((p.name || "?").slice(0, 1))}</span></div>`}</div>
    ${imgs.length > 1 ? `<div class="pv-dots">${imgs.map((_, i) => `<button type="button" data-act="pv-go" data-i="${i}" aria-current="${i === PV.i}" aria-label="${i + 1}"></button>`).join("")}</div>` : ""}
    <div class="pv-body">
      <div class="vbadges inline">${so ? `<span class="vb out">${esc(t("outOfStock"))}</span>` : ""}${!so && pc ? `<span class="vb promo">−${pc}%</span>` : ""}${!so && p.is_new ? `<span class="vb new">${esc(t("pubNew"))}</span>` : ""}${so ? "" : prodBadges(p)}${p.category ? `<span class="vb cat">${esc(p.category)}</span>` : ""}</div>
      <h2>${esc(p.name)}</h2>
      <div class="vprice big"><b class="num">${money(p.price)} <small>${esc(t("cur"))}</small></b>${pc ? `<s class="num">${money(p.compare_price)} ${esc(t("cur"))}</s>` : ""}</div>
      ${isPre(p) ? `<p class="pv-note pre">📅 ${esc(t("preFrom"))} <b>${esc(fmtDue(p.preorder_on))}</b></p>` : ""}
      ${p.sale_until ? `<p class="pv-note until">⏳ ${esc(t("untilTxt"))} <b>${esc(fmtDue(p.sale_until))}</b></p>` : ""}
      ${tierList(p).length ? `<div class="pv-tiers">${tierList(p).map(x => `<span><b class="num">${esc(x.q)}+</b> → <b class="num">${money(x.p)}</b> ${esc(t("cur"))} ${esc(t("packEach"))}</span>`).join("")}</div>` : ""}
      ${p.description ? `<p class="pv-desc">${esc(p.description)}</p>` : ""}
      ${videoBlock(p)}
      ${(p.options || []).length ? `<div class="pv-opts">${p.options.map(g => `<div><b>${esc(g.n)}</b> <span class="muted">${esc(g.c.map(c => c.n + (+c.p ? ` (+${money(c.p)})` : "")).join(" · "))}</span></div>`).join("")}</div>` : ""}
      ${hasVar(p) ? `<div class="pv-opts"><div><b>${esc(labA(p))}</b> <span class="muted">${esc([...new Set(p.variants.map(v => v.color).filter(Boolean))].join(" · "))}</span></div>${p.variants.some(v => v.size) ? `<div><b>${esc(labB(p))}</b> <span class="muted">${esc([...new Set(p.variants.map(v => v.size).filter(Boolean))].join(" · "))}</span></div>` : ""}</div>` : ""}
      ${dopts.length ? "" : `<p class="muted pv-del">🚚 ${esc(t("deliveryShort"))} : <b class="num">${money(p.delivery_fee != null ? p.delivery_fee : (+sh.delivery_fee || 0))} ${esc(t("cur"))}</b></p>`}
      <a class="linkbtn pv-share" href="https://wa.me/?text=${encodeURIComponent(share)}" target="_blank" rel="noopener">${ico("share", 16)} ${esc(t("pubShareProd"))}</a>
    </div>
    <div class="pv-foot">${sh.vacation_until ? `<span class="vb out big">🌴 ${esc(t("vacTitle"))}</span>` : so ? `<span class="vb out big">${esc(t("outOfStock"))}</span>`
      : o ? `${q ? `<span class="pv-in">✓ ${q} ${esc(t("pubInCart"))}</span>` : ""}<button type="button" class="btn primary big" data-act="pub-opt" data-id="${p.id}" ${left <= 0 ? "disabled" : ""}>${esc(t("pubChoose"))} +</button>`
      : `<div class="vstep big" role="group"><button type="button" data-act="pv-qty" data-d="-1" ${q ? "" : "disabled"}>−</button><span class="num">${q}</span><button type="button" data-act="pv-qty" data-d="1" ${left <= 0 ? "disabled" : ""}>+</button></div>
         <button type="button" class="btn primary big" data-act="pv-add" ${left <= 0 && !q ? "disabled" : ""}>${esc(q ? t("pubSeeCart") : t("pubAdd"))}</button>`}</div>
  </div></div>`;
  const gal = $("pv-gal");
  if (gal) { if (PV.i) gal.scrollLeft = (lang === "ar" ? -1 : 1) * PV.i * gal.clientWidth;
    gal.addEventListener("scroll", () => { const i = Math.round(Math.abs(gal.scrollLeft) / Math.max(1, gal.clientWidth)); if (i !== PV.i) { PV.i = i; document.querySelectorAll(".pv-dots button").forEach((b, k) => b.setAttribute("aria-current", k === i)); } }, {passive:true}); }
}

/* ---- réglages vendeuse : « Ma vitrine » */
function vitrineCard() {
  const P = S.profile || {}, cur = P.theme_color || THEMES[0];
  return `<section class="card vitrine"><h3 class="sec">${esc(t("vitSec"))}</h3><p class="hint">${esc(t("vitHint"))}</p>
    <div class="vcov">${P.cover_url ? `<img src="${esc(P.cover_url)}" alt="">` : `<span class="hero-pattern" style="--accent:${esc(cur)}"></span>`}
      <label class="btn sm" for="v-cover">📷 ${esc(t(P.cover_url ? "vitCoverChange" : "vitCoverPick"))}</label><input type="file" id="v-cover" accept="image/*" hidden></div>
    <small class="hint">${esc(t("vitCoverHint"))}</small>
    <div class="field"><label for="v-about">${esc(t("vitAbout"))}</label><textarea id="v-about" rows="3" maxlength="600" placeholder="${esc(t("vitAboutPh"))}">${esc(P.about || "")}</textarea></div>
    <div class="field"><span class="lbl">${esc(t("vitStyle"))}</span><div class="stylepick">
      <button type="button" data-act="v-style" data-v="classic" aria-pressed="${(P.theme_style || "classic") === "classic"}"><span class="sp-prev classic"><i></i><b></b><u></u><u></u></span><b>${esc(t("vitClassic"))}</b><small>${esc(t("vitClassicX"))}</small></button>
      <button type="button" data-act="v-style" data-v="bold" aria-pressed="${P.theme_style === "bold"}"><span class="sp-prev bold"><em>ABC.</em><i></i></span><b>${esc(t("vitBold"))}</b><small>${esc(t("vitBoldX"))}</small></button></div></div>
    <div class="field"><span class="lbl">${esc(t("vitColor"))}</span><div class="swatches">${THEMES.map(c => `<button type="button" class="swc" style="--c:${c}" data-act="v-theme" data-v="${c}" aria-pressed="${cur.toLowerCase() === c.toLowerCase()}" aria-label="${c}"></button>`).join("")}</div></div>
    <div class="actions" style="border:0;padding:0">${P.slug ? `<a class="btn" href="${esc(shopUrl(P.slug))}" target="_blank" rel="noopener">${esc(t("vitSee"))} ↗</a>` : ""}<span class="spacer"></span>
      <button type="button" class="btn primary" data-act="v-save">${esc(t("save"))}</button></div></section>`;
}
function bindVitrine() {
  const inp = $("v-cover"); if (!inp) return;
  inp.addEventListener("change", async e => { const file = e.target.files && e.target.files[0]; if (!file) return;
    toast(t("uploading"));
    try { const blob = await compressImage(file, 1600, 0.82); const path = S.shopId + "/cover-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + ".jpg";
      const up = await sb.storage.from("product-images").upload(path, blob, {contentType:"image/jpeg", upsert:false, cacheControl:"31536000"}); if (up.error) throw up.error;
      const url = sb.storage.from("product-images").getPublicUrl(path).data.publicUrl;
      S.profile = must(await sb.from("profiles").update({cover_url:url}).eq("id", S.user.id).select().single()); render(); toast(t("vitSaved")); }
    catch (err) { console.error(err); toast(t("photoErr") + " [" + (err.message || err) + "]"); } });
}

function renderPublic() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("fab").hidden = true;
  const app = $("app");
  if (PUB.loading) { app.innerHTML = skel("grid"); return; }
  if (PUB.err) { app.innerHTML = `<div class="auth"><p class="logo">Daftar<b>.</b></p><div class="banner">${esc(PUB.err === "notfound" ? t("pubNotFound") : t("err"))}</div></div>`; return; }
  const sh = PUB.shop, fb = socialUrl(sh.facebook, "fb"), ig = socialUrl(sh.instagram, "ig");
  applyTheme(sh.theme); app.classList.add("pubwide");
  if (PUB.closed) { app.innerHTML = `<header class="top pubhead"><div class="brand"><h1>${esc(sh.name)}</h1></div>${langSwitch()}</header><div class="empty">${esc(t("pubClosed"))}</div><p class="powered">${esc(t("pubPowered"))}</p>`; return; }
  const head = pubHero(sh);
  const foot = (sh.return_policy ? `<details class="card retpol"><summary>🔄 ${esc(t("rpTitle"))}</summary><p>${esc(sh.return_policy)}</p></details>` : "") + `<p class="powered">${esc(t("pubPowered"))} · ${legalLinks()}</p>`;
  if (PUB.sent) {
    const lines = PUB.sent.items.map(i => `- ${i.name} × ${i.qty}`).join("\n");
    const msg = `مرحباً، أرسلت طلباً رقم #${PUB.sent.no}\n${lines}\nالمجموع: ${money(PUB.sent.total)} د.أ\nالاسم: ${PUB.sent.name}` + (PUB.sent.track ? `\nرابط التتبّع: ${trackUrl(PUB.sent.track)}` : "");
    const wa = waNumber(sh.whatsapp);
    app.innerHTML = head + `<section class="card setup done">
      <span class="eyebrow">${esc(t("pubOrderNo"))} <span class="num">#${esc(PUB.sent.no)}</span></span>
      <h2>${esc(t("pubThanks"))}</h2><p class="muted">${esc(t("pubWillContact"))}</p>${PUB.sent.loyalty ? `<p class="freenote ok">${esc(t("loyGot"))}</p>` : ""}
      <div class="sum"><span>${esc(t("total"))}</span><span class="total num">${money(PUB.sent.total)} ${esc(t("cur"))}</span></div>
      ${PUB.sent.track ? `<div class="trkbox"><span class="lbl">${esc(t("trkLink"))}</span><div class="alias"><code dir="ltr">${esc(trackUrl(PUB.sent.track))}</code><button type="button" class="btn" data-act="copy" data-v="${esc(trackUrl(PUB.sent.track))}">${ico("link", 17)}${esc(t("copy"))}</button></div>
        <small class="muted">${esc(t("trkSave"))}</small><a class="btn primary" href="${esc(trackUrl(PUB.sent.track))}">${esc(t("trkOpen"))} →</a></div>` : ""}
      ${PUB.sent.payment === "card" && PUB.sent.track ? `<div class="cardbox">💳 <span>${esc(t("cardRedirect"))}</span><button type="button" class="btn primary" data-act="card-pay" data-v="${esc(PUB.sent.track)}">${esc(t("cardPayNow"))}</button></div>` : ""}
      ${PUB.sent.payment === "cliq" && sh.cliq ? `<span class="lbl">${esc(t("pubPayCliq"))}</span><div class="alias"><code dir="ltr">${esc(sh.cliq)}</code><button type="button" class="btn" data-act="copy" data-v="${esc(sh.cliq)}">${ico("link", 17)}${esc(t("copy"))}</button></div>` : ""}
      ${wa && PUB.sent.payment === "cod" ? `<p class="freenote">${esc(t("pubConfirmTip"))}</p>` : ""}
      <div class="actions" style="border:0;padding:0">
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("pubWaSeller"))}</a>` : ""}
        <span class="spacer"></span><button type="button" class="btn" data-act="pub-again">${esc(t("pubAgain"))}</button></div></section>` + foot;
    return;
  }
  const n = pubCount(), sub = pubSubtotal();
  const dopts = Array.isArray(sh.delivery_options) ? sh.delivery_options : [];
  if (dopts.length && (PUB.dsel == null || PUB.dsel >= dopts.length)) PUB.dsel = 0;
  const fee0 = !n ? 0 : dopts.length ? (+dopts[PUB.dsel].p || 0) : [...new Set(pubLines().map(l => l.p))].reduce((m, p) => Math.max(m, p.delivery_fee != null ? +p.delivery_fee : (+sh.delivery_fee || 0)), 0);
  const fdmin = sh.free_delivery_min != null ? +sh.free_delivery_min : null, pr = PUB.promo && sub >= +PUB.promo.min_total ? PUB.promo : null;
  if (PUB.promo && !pr) PUB.promoErr = t("pubPromoMin") + " " + money(PUB.promo.min_total) + " " + t("cur");
  const zm = zoneMin(sh, PUB.area), minO = sh.min_order != null ? +sh.min_order : null;
  const freeDel = (fdmin != null && sub >= fdmin) || (zm != null && sub >= zm) || (pr && pr.kind === "free_delivery");
  const ly = !pr && loyReady() && n ? PUB.loy : null;
  const fee = freeDel || (ly && ly.kind === "free_delivery") ? 0 : fee0;
  const disc = ly ? (ly.kind === "percent" ? Math.round(sub * Math.min(+ly.value, 100) / 100 * 1000) / 1000 : ly.kind === "amount" ? Math.min(+ly.value, sub) : 0) : !pr ? 0 : pr.kind === "percent" ? Math.round(sub * Math.min(+pr.value, 100) / 100 * 1000) / 1000 : pr.kind === "amount" ? Math.min(+pr.value, sub) : 0;
  const grand = sub + fee - disc;
  const grid = pubCatalog();
  const today = new Date(); const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const vac = sh.vacation_until;
  const form = vac ? `<section class="card vacbox" id="pubform"><span class="vacic">🌴</span><h3>${esc(t("vacTitle"))}</h3><p>${esc(sh.vacation_msg || t("vacDefault"))}</p>
      <p class="muted">${esc(t("vacBack"))} <b>${esc(fmtDue(nextDay(vac)))}</b></p></section>` : PUB.products.length ? `<section class="card" id="pubform"><h3 class="sec">${esc(t("pubYourOrder"))}</h3>${PUB.reorder ? `<div class="banner ok rebox">🔁 ${esc(t("reorderOk"))}${PUB.reorder.skipped ? `<br><small>${esc(t("reorderSkip"))}</small>` : ""}</div>` : ""}
    ${n ? `<div class="ledger num">${pubLines().map(l => `<div><span>${esc(l.name)} × ${l.qty}${l.base ? ` <small class="packtag">📦 ${esc(t("packLine"))}</small>` : ""}${l.opts ? ` <button type="button" class="linkbtn" data-act="pub-line-del" data-i="${l.i}" aria-label="×">✕</button>` : ""}</span><b>${money(l.qty * l.price)}</b></div>`).join("")}
      <div><span>${esc(t("pubFee"))}${dopts.length ? ` · ${esc(dopts[PUB.dsel].n)}` : ""}</span><b>${fee ? money(fee) : freeDel && fee0 ? `<s class="muted">${money(fee0)}</s> ${esc(t("freeDelivery"))}` : esc(t("freeDelivery"))}</b></div>
      ${disc ? `<div class="disc"><span>${ly ? "💝 " + esc(t("loyReward")) : esc(t("pubDiscount")) + " (" + esc(pr.code) + ")"}</span><b>−${money(disc)}</b></div>` : ""}
      <div class="rest"><span>${esc(t("total"))}</span><b>${money(grand)} ${esc(t("cur"))}</b></div></div>
      ${ly ? `<p class="freenote ok">${esc(t("loyReady"))}</p>` : PUB.loy && n && !pr ? `<p class="freenote">${esc(t("loyLeft").replace("{k}", Math.max(1, PUB.loy.n - PUB.loy.progress)).replace("{r}", loyTxt(PUB.loy)))}</p>` : ""}
      ${minO && sub < minO ? `<p class="freenote warn">⚠️ ${esc(t("minNote").replace("{m}", money(minO)).replace("{r}", money(minO - sub)))}</p>` : ""}
      ${zm != null && (fdmin == null || sub < fdmin) ? `<p class="freenote ${sub >= zm ? "ok" : ""}">📍 ${esc(sub >= zm ? t("zoneOk") : t("zoneNote").replace("{m}", money(zm)))}</p>` : ""}
      ${fdmin != null ? (sub >= fdmin ? `<p class="freenote ok">${esc(t("pubFreeOk"))}</p>` : `<p class="freenote">${esc(t("pubFreeLeft"))} <b class="num">${money(fdmin - sub)} ${esc(t("cur"))}</b> ${esc(t("pubFreeLeft2"))}</p>`) : ""}
      ${sh.has_promo ? `<div class="promoin">${pr ? `<span class="pill delivered">🏷️ ${esc(pr.code)}</span><button type="button" class="linkbtn" data-act="pub-promo-rm">${esc(t("pubRemove"))}</button>`
        : `<input id="c-promo" dir="ltr" placeholder="${esc(t("pubPromo"))}" value="${esc(PUB.promo ? PUB.promo.code : "")}" maxlength="20" autocapitalize="characters" style="text-transform:uppercase"><button type="button" class="btn" data-act="pub-promo">${esc(t("pubApply"))}</button>`}</div>
        ${PUB.promoErr ? `<small class="err">${esc(PUB.promoErr)}</small>` : ""}` : ""}` : `<p class="muted">${esc(t("pubPickOne"))}</p>`}
    <h3 class="sec" style="margin-top:6px">${esc(t("pubYourInfo"))}</h3>
    <form id="pform2" class="pform" novalidate>
      <div class="grid2">
        <div class="field"><label for="c-n">${esc(t("name"))}</label><input id="c-n" value="${esc(PUB.name)}" autocomplete="name" maxlength="80"></div>
        <div class="field"><label for="c-p">${esc(t("phone"))}</label><input id="c-p" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(PUB.phone)}" autocomplete="tel"></div></div>
      ${areaPick("c-a", PUB.area)}
      <div class="field"><label for="c-d">${esc(t("due"))}${+sh.lead_days > 0 || sh.daily_cap != null || preMin() ? " *" : ""}</label><input id="c-d" type="date" min="${esc(minDue(sh))}" value="${esc(PUB.due)}">
        ${+sh.lead_days > 0 ? `<small class="hint">⏳ ${esc(t("leadHint").replace("{d}", sh.lead_days))}</small>` : ""}
        ${preMin() ? `<small class="hint">📅 ${esc(t("preNeed").replace("{d}", fmtDue(preMin())))}</small>` : ""}
        ${PUB.due && (sh.full_days || []).includes(PUB.due) ? `<small class="err">${esc(t("dayFull"))}</small>` : ""}</div>
      ${Array.isArray(sh.time_slots) && sh.time_slots.length ? `<div class="field"><span class="lbl">🕒 ${esc(t("slotLbl"))} *</span><div class="dchoices slots">${sh.time_slots.map(x => `<button type="button" class="dchoice" data-act="pub-slot" data-v="${esc(x)}" aria-pressed="${PUB.slot === x}"><span dir="ltr">${esc(x)}</span></button>`).join("")}</div></div>` : ""}
      <div class="field"><label for="c-addr">${esc(t("address"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="c-addr" value="${esc(PUB.address || "")}" placeholder="${esc(t("addressPh"))}" maxlength="200" autocomplete="street-address"></div>
      ${dopts.length ? `<div class="field"><span class="lbl">${esc(t("chooseDelivery"))}</span><div class="dchoices">${dopts.map((d, i) => `<button type="button" class="dchoice" data-act="pub-dsel" data-i="${i}" aria-pressed="${PUB.dsel === i}"><span>${esc(d.n)}</span><b class="num">${+d.p ? money(d.p) + " " + esc(t("cur")) : esc(t("freeDelivery"))}</b></button>`).join("")}</div></div>` : ""}
      <div class="field"><span class="lbl">${esc(t("payment"))}</span><div class="seg">
        <button type="button" data-act="pub-pay" data-v="cod" aria-pressed="${PUB.payment==="cod"}">${esc(t("cod"))}</button>
        ${sh.card ? `<button type="button" data-act="pub-pay" data-v="card" aria-pressed="${PUB.payment==="card"}">💳 ${esc(t("card"))}</button>` : ""}
        ${sh.cliq ? `<button type="button" data-act="pub-pay" data-v="cliq" aria-pressed="${PUB.payment==="cliq"}">${esc(t("cliqWallet"))}</button>` : ""}</div></div>
      ${PUB.payment === "cliq" && sh.cliq ? `<div class="cliqbox"><strong>${esc(t("cliqPayTitle"))}</strong>
        <span>${esc(t("cliqPayTo"))}</span>${walletRow()}<div class="alias"><code dir="ltr">${esc(sh.cliq)}</code><button type="button" class="btn" data-act="copy" data-v="${esc(sh.cliq)}">${ico("link", 17)}${esc(t("copy"))}</button></div>
        <div class="sum"><span>${esc(t("cliqAmount"))}</span><span class="total num">${money(grand)} ${esc(t("cur"))}</span></div>
        <span class="lbl">${esc(t("proofLbl"))} *</span>
        <label class="proofpick">${PUB.proofUrl ? `<img src="${esc(PUB.proofUrl)}" alt="">` : ""}<span class="btn">${esc(PUB.proofUrl ? t("proofChange") : t("proofPick"))} 📎</span><input type="file" id="c-proof" accept="image/*" hidden></label></div>` : ""}
      <div class="giftbox ${PUB.gift.on ? "on" : ""}"><label class="check"><input type="checkbox" id="g-on" ${PUB.gift.on ? "checked" : ""}> <b>${esc(t("giftOn"))}</b></label>
        ${PUB.gift.on ? `<div class="grid2"><div class="field"><label for="g-to">${esc(t("giftTo"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="g-to" maxlength="80" value="${esc(PUB.gift.to)}"></div>
          <div class="field"><label for="g-ph">${esc(t("giftPhone"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="g-ph" type="tel" dir="ltr" placeholder="07XXXXXXXX" maxlength="16" value="${esc(PUB.gift.phone)}"></div></div>
          <div class="field"><label for="g-msg">${esc(t("giftMsg"))}</label><textarea id="g-msg" rows="2" maxlength="300" placeholder="${esc(t("giftMsgPh"))}">${esc(PUB.gift.msg)}</textarea></div>
          <label class="check"><input type="checkbox" id="g-hide" ${PUB.gift.hide ? "checked" : ""}> ${esc(t("giftHide"))}</label>
          ${PUB.gift.hide && PUB.payment === "cod" ? `<small class="err">${esc(t("giftCodWarn"))}</small>` : ""}` : ""}</div>
      <div class="field"><label for="c-note">${esc(t("note"))} <span class="opt">(${esc(t("optional"))})</span></label><input id="c-note" value="${esc(PUB.note)}" maxlength="500"></div>
      <div class="hp" aria-hidden="true"><label for="c-web">Website</label><input id="c-web" tabindex="-1" autocomplete="off" value=""></div>
      ${PUB.ferr ? `<div class="err">${esc(PUB.ferr)}</div>` : ""}
      <button type="submit" class="btn primary big" ${PUB.busy ? "disabled" : ""}>${esc(PUB.busy ? t("pubSending") : t("pubSend"))}${n ? ` · ${money(grand)} ${esc(t("cur"))}` : ""}</button>
    </form></section>` : "";
  const bar = n && !vac ? `<div class="cartbar"><span><b class="num">${n}</b> ${esc(t("pubItems"))} · <b class="num">${money(grand)} ${esc(t("cur"))}</b></span><button type="button" class="btn primary" data-act="pub-go">${esc(t("pubOrder"))} ↓</button></div>` : "";
  app.innerHTML = `<div class="vshop ${sh.style === "bold" ? "bold" : ""}">` + head + grid + pubReviews(sh) + form + foot + `</div>` + bar;
  const pf = $("pubform"), cb = app.querySelector(".cartbar");
  if (pf && cb && "IntersectionObserver" in window) {
    if (renderPublic._io) renderPublic._io.disconnect();
    renderPublic._io = new IntersectionObserver(es => { cb.hidden = es.some(e => e.isIntersecting); }, {threshold:0.05});
    renderPublic._io.observe(pf);
  }
  const pqEl = $("pub-q");
  if (pqEl) pqEl.addEventListener("input", e => { PUB.pq = e.target.value; const pos = e.target.selectionStart; renderPublic(); const el2 = $("pub-q"); if (el2) { el2.focus(); try { el2.setSelectionRange(pos, pos); } catch (x) {} } });
  const f = $("pform2");
  if (f) {
    f.addEventListener("change", e => { if (e.target.id === "c-d") { PUB.due = e.target.value; renderPublic(); }
      if (e.target.id === "g-on" || e.target.id === "g-hide") { PUB.gift[e.target.id === "g-on" ? "on" : "hide"] = e.target.checked; renderPublic(); } });
    f.addEventListener("input", e => { const m = {"c-n":"name","c-p":"phone","c-a":"area","c-d":"due","c-note":"note","c-web":"website","c-addr":"address"}[e.target.id]; if (m) PUB[m] = e.target.value;
      const g = {"g-to":"to","g-ph":"phone","g-msg":"msg"}[e.target.id]; if (g) PUB.gift[g] = e.target.value;
      if (e.target.id === "c-a" && zoneMin(PUB.shop, e.target.value) !== PUB._zm) { PUB._zm = zoneMin(PUB.shop, e.target.value); renderPublic(); } });
    f.addEventListener("submit", submitPublic);
    const pf2 = $("c-proof");
    if (pf2) pf2.addEventListener("change", async e => { const file = e.target.files && e.target.files[0]; if (!file) return;
      try { PUB.proofFile = await compressImage(file, 1400, 0.85); PUB.proofUrl = URL.createObjectURL(PUB.proofFile); PUB.ferr = ""; }
      catch (err) { console.error(err); PUB.ferr = t("proofUploadErr"); }
      renderPublic(); });
  }
}
const loyTxt = L => L.kind === "percent" ? t("rPct").replace("{v}", +L.value) : L.kind === "amount" ? t("rAmt").replace("{v}", money(L.value)) : t("rFree");
const loyReady = () => !!(PUB && PUB.loy && PUB.loy.progress >= PUB.loy.n);
const minDue0 = sh => { const d = new Date(); d.setDate(d.getDate() + Math.max(0, +sh.lead_days || 0)); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
// date minimum : délai de la boutique, et date de disponibilité des produits en précommande du panier
const preMin = () => (PUB && PUB.products ? pubLines().map(l => l.p).filter(isPre).map(p => p.preorder_on).sort().pop() : "") || "";
const minDue = sh => { const a = minDue0(sh), b = preMin(); return b > a ? b : a; };
async function submitPublic(e) {
  e.preventDefault(); if (PUB.busy) return;
  PUB.ferr = "";
  const items = pubLines().map(l => l.opts ? {product_id:l.pid, qty:l.qty, opts:l.opts, variant:l.variant || undefined, note:l.note || undefined} : {product_id:l.p.id, qty:l.qty});
  const sh0 = PUB.shop, needDate = +sh0.lead_days > 0 || sh0.daily_cap != null, slots = Array.isArray(sh0.time_slots) ? sh0.time_slots : [];
  if (!items.length) PUB.ferr = t("pubPickOne");
  else if (PUB.name.trim().length < 2) PUB.ferr = t("pubNameErr");
  else if (String(PUB.phone).replace(/\D/g, "").length < 8) PUB.ferr = t("pubPhoneErr");
  else if (!phoneOk(PUB.phone)) PUB.ferr = t("phoneJo");
  else if (!apOk(apParse(PUB.area))) PUB.ferr = t("errCity");
  else if (needDate && !PUB.due) PUB.ferr = t("dueNeed");
  else if (preMin() && (!PUB.due || PUB.due < preMin())) PUB.ferr = t("preNeed").replace("{d}", fmtDue(preMin()));
  else if (PUB.due && PUB.due < minDue(sh0)) PUB.ferr = t("dueSoon").replace("{d}", sh0.lead_days);
  else if (PUB.due && (sh0.full_days || []).includes(PUB.due)) PUB.ferr = t("dayFull");
  else if (slots.length && !slots.includes(PUB.slot)) PUB.ferr = t("slotNeed");
  else if (PUB.payment === "cliq" && !PUB.proofFile) PUB.ferr = t("proofErr");
  else if (sh0.min_order != null && pubSubtotal() < +sh0.min_order) PUB.ferr = t("minErr");
  else if (PUB.gift.on && PUB.gift.hide && PUB.payment === "cod") PUB.ferr = t("giftCodWarn");
  if (PUB.ferr) { renderPublic(); $("pubform").scrollIntoView({block:"start"}); return; }
  PUB.busy = true; renderPublic();
  let proof = "";
  if (PUB.payment === "cliq") {
    proof = "p/" + (crypto.randomUUID ? crypto.randomUUID() : "00000000-0000-4000-8000-" + String(Date.now()).padStart(12, "0").slice(-12)) + ".jpg";
    const up = await sb.storage.from("payment-proofs").upload(proof, PUB.proofFile, {contentType:"image/jpeg", upsert:false});
    if (up.error) { console.error(up.error); PUB.busy = false; PUB.ferr = t("proofUploadErr"); renderPublic(); return; }
  }
  const dsel = Array.isArray(PUB.shop.delivery_options) && PUB.shop.delivery_options.length ? PUB.dsel : null;
  const r = await sb.rpc("place_order", {p_slug:SHOP_SLUG, p_name:PUB.name.trim(), p_phone:PUB.phone.trim(), p_area:PUB.area.trim(), p_due:PUB.due || null,
    p_payment:PUB.payment, p_note:PUB.note.trim(), p_items:items, p_website:PUB.website, p_address:(PUB.address || "").trim(), p_promo:PUB.promo ? PUB.promo.code : "", p_delivery:dsel, p_proof:proof, p_slot:slots.length ? PUB.slot : "", ...(PUB.gift.on ? {p_gift:{on:true, to:PUB.gift.to.trim(), phone:PUB.gift.phone.trim(), msg:PUB.gift.msg.trim(), hide:!!PUB.gift.hide}} : {})});
  PUB.busy = false;
  if (r.error) {
    console.error(r.error); const m = String(r.error.message || "");
    if (/out_of_stock/.test(m)) { PUB.ferr = t("outErr"); const g2 = await sb.rpc("get_shop", {p_slug:SHOP_SLUG}); if (!g2.error && g2.data) { PUB.products = g2.data.products || PUB.products; PUB.lines = []; PUB.qty = {}; } renderPublic(); return; }
    PUB.ferr = /too_many/.test(m) ? t("pubTooMany") : /bad_phone/.test(m) ? t("pubPhoneErr") : /bad_name/.test(m) ? t("pubNameErr") :
               /bad_date/.test(m) ? t("pubDateErr") : /day_full/.test(m) ? (PUB.shop.full_days = (PUB.shop.full_days || []).concat(PUB.due), t("dayFull")) : /too_soon/.test(m) ? t("dueSoon").replace("{d}", PUB.shop.lead_days) : /need_date/.test(m) ? t("dueNeed") : /bad_slot/.test(m) ? t("slotNeed") : /bad_note/.test(m) ? t("noteNeed") : /vacation/.test(m) ? t("vacClosed") : /shop_closed/.test(m) ? t("pubClosed") : /shop_not_found/.test(m) ? t("pubNotFound") : /bad_promo/.test(m) ? (PUB.promo = null, t("pubPromoBad")) : /bad_variant/.test(m) ? t("stPickVariant") : /bad_proof/.test(m) ? t("proofErr") : /min_order/.test(m) ? t("minErr") : /preorder/.test(m) ? t("preNeed").replace("{d}", fmtDue(preMin() || todayIso())) : /gift_cod/.test(m) ? t("giftCodWarn") : /bad_product|bad_items|bad_options|bad_delivery/.test(m) ? t("pubPickOne") : t("err");
    renderPublic(); return;
  }
  if (r.data.track) rememberTrack(SHOP_SLUG, r.data.no, r.data.track);
  try { localStorage.setItem("daftar-buyer", JSON.stringify({name:PUB.name.trim(), phone:PUB.phone.trim(), area:PUB.area.trim(), address:(PUB.address || "").trim()})); } catch (e) {}
  fbqT("Purchase", {value:+r.data.total || 0, num_items:pubCount()});
  if (PUB.payment === "card" && r.data.track) { PUB.sentCard = true; startCardPay(r.data.track); }
  PUB.sent = {track:r.data.track || "", no:r.data.no, total:r.data.total, payment:PUB.payment, name:PUB.name.trim(), loyalty:!!r.data.loyalty,
    items:pubLines().map(l => ({name:l.name, qty:l.qty}))};
  PUB.qty = {}; PUB.lines = []; PUB.promo = null; PUB.promoErr = ""; PUB.proofFile = null; PUB.proofUrl = ""; PUB.reorder = null; PUB.loy = null; PUB.gift = {on:false, to:"", phone:"", msg:"", hide:false}; renderPublic(); scrollTo(0, 0);
}

/* ------------------------------------------------------------------ livreurs (vendeuse) */
function driverMsg(o, d) {
  const P = S.profile || {};
  return `مرحباً ${d.name}، طلب جديد للتوصيل #${o.no}\n${o.customer_name} — ${o.area || ""}${o.address ? "، " + o.address : ""}\n` +
         (!o.paid ? `المبلغ المطلوب: ${money(orderTotal(o))} د.أ\n` : "") + `كل طلباتك: ${driverUrl(d.token)}` + (P.shop_name ? `\n— ${P.shop_name}` : "");
}
function renderDrivers() {
  $("toolbar").innerHTML = `<span class="spacer"></span><button class="btn primary" data-act="new-driver">${ico("plus", 18)}${esc(t("newDriver"))}</button>`;
  if (!S.drivers.length) { $("list").innerHTML = emptyBox("drivers", t("eDrvT"), t("noDrivers"), `<button type="button" class="btn primary" data-act="new-driver">${ico("plus", 18)}${esc(t("newDriver"))}</button>`); return; }
  $("list").innerHTML = S.drivers.map(d => {
    const mine = S.orders.filter(o => o.driver_id === d.id);
    const ship = mine.filter(o => o.status === "shipping").length;
    const cash = mine.filter(o => o.status === "delivered" && !o.cash_settled && o.cash_collected != null).reduce((a, o) => a + (+o.cash_collected || 0), 0);
    const url = driverUrl(d.token), wa = waNumber(d.phone);
    const msg = `مرحباً ${d.name}، هذا رابط طلبات التوصيل الخاصة بك. افتحه لترى الطلبات وتؤكد التسليم:\n${url}`;
    return `<article class="card">
      <div class="card-h"><div class="who"><strong>${esc(d.name)}</strong><small class="num" dir="ltr" style="text-align:start">${esc(d.phone)}</small></div>
        <span class="pill shipping">${ship} ${esc(t("inDelivery"))}</span></div>
      <div class="ledger num"><div class="rest"><span>${esc(t("cashToSettle"))}</span><b>${money(cash)} ${esc(t("cur"))}</b></div></div>
      <span class="lbl">${esc(t("driverLink"))}</span><div class="alias"><code dir="ltr" class="url">${esc(url)}</code></div>
      <div class="actions">
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("wa", 17)}${esc(t("sendLink"))}</a>` : ""}
        <button class="btn" data-act="copy" data-v="${esc(url)}">${ico("link", 17)}${esc(t("copy"))}</button>
        ${cash > 0 ? `<button class="btn primary" data-act="settle" data-id="${d.id}">${esc(t("settle"))}</button>` : ""}
        <span class="spacer"></span>
        <button class="btn ghost" data-act="new-token" data-id="${d.id}">${esc(t("newLink"))}</button>
        <button class="btn ghost" data-act="edit-driver" data-id="${d.id}">${esc(t("edit"))}</button></div></article>`;
  }).join("");
}
let DF = null;
function openDriverForm(id) {
  const d = id ? S.drivers.find(x => x.id === id) : null;
  DF = d ? {id:d.id, name:d.name, phone:d.phone, err:"", confirm:false} : {id:null, name:"", phone:"", err:"", confirm:false};
  renderDriverForm();
}
function renderDriverForm() {
  $("modal").innerHTML = `<div class="overlay" data-act="close-bg" dir="${lang==="ar"?"rtl":"ltr"}"><form class="sheet" id="dform" novalidate>
    <h2>${esc(DF.id ? t("editDriver") : t("newDriver"))}</h2>
    <div class="grid2">
      <div class="field"><label for="d-name">${esc(t("name"))}</label><input id="d-name" value="${esc(DF.name)}" maxlength="80"></div>
      <div class="field"><label for="d-phone">${esc(t("phone"))} (WhatsApp)</label><input id="d-phone" type="tel" dir="ltr" placeholder="07XXXXXXXX" value="${esc(DF.phone)}"></div></div>
    ${DF.err ? `<div class="err">${esc(DF.err)}</div>` : ""}
    <div class="actions" style="border:0;padding:0">
      ${DF.id ? (DF.confirm ? `<span class="confirm">${esc(t("confirmDelDriver"))} <button type="button" class="btn danger" data-act="drv-del-yes">${esc(t("yes"))}</button><button type="button" class="btn ghost" data-act="drv-del-no">${esc(t("no"))}</button></span>` : `<button type="button" class="btn ghost" data-act="drv-del">${esc(t("del"))}</button>`) : ""}
      <span class="spacer"></span><button type="button" class="btn ghost" data-act="close">${esc(t("cancel"))}</button><button type="submit" class="btn primary">${esc(t("save"))}</button></div>
  </form></div>`;
  const f = $("dform");
  f.addEventListener("input", e => { if (e.target.id === "d-name") DF.name = e.target.value; if (e.target.id === "d-phone") DF.phone = e.target.value; });
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (!DF.name.trim()) { DF.err = t("errDriver"); renderDriverForm(); return; }
    const body = {name:DF.name.trim(), phone:DF.phone.trim()};
    const ok = await guarded(async () => {
      const row = DF.id ? must(await sb.from("drivers").update(body).eq("id", DF.id).select().single())
                        : must(await sb.from("drivers").insert(body).select().single());
      upsertLocal(S.drivers, row);
    }, t("driverSaved"));
    if (ok) { closeModal(); DF = null; render(); }
  });
}

/* ------------------------------------------------------------------ page du livreur */
async function loadDriver() {
  if (!DRV) DRV = {loading:true, err:"", data:null, open:null, mode:"", cash:"", reason:"", busy:false};
  DRV.loading = !DRV.data; renderDriver();
  try {
    const r = await sb.rpc("driver_orders", {p_token:DRIVER_TOKEN});
    if (r.error) throw r.error;
    if (!r.data) DRV.err = "bad"; else {
      DRV.data = r.data; DRV.err = "";
      let chosen = null; try { chosen = localStorage.getItem("daftar-lang"); } catch (e) {}
      if (!T[chosen]) lang = "ar";
    }
  } catch (e) { console.error(e); DRV.err = "load"; }
  DRV.loading = false; renderDriver();
}
function renderDriver() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("fab").hidden = true;
  const app = $("app");
  if (DRV.loading) { app.innerHTML = skel("few"); return; }
  if (DRV.err) { app.innerHTML = `<div class="auth"><p class="logo">Daftar<b>.</b></p><div class="banner">${esc(DRV.err === "bad" ? t("drvBadLink") : t("err"))}</div></div>`; return; }
  const D = DRV.data, orders = D.orders || [];
  const active = orders.filter(o => o.status === "shipping"), done = orders.filter(o => o.status !== "shipping");
  const cashToday = done.filter(o => o.status === "delivered").reduce((a, o) => a + (+o.cash_collected || 0), 0);
  const card = o => {
    const tel = String(o.phone || "").replace(/[^0-9+]/g, ""), wa = waNumber(o.phone), isOpen = DRV.open === o.id;
    const toCollect = o.paid ? 0 : +o.total;
    const doneCash = o.status === "delivered" && o.cash_collected != null;
    const q = encodeURIComponent([o.address, o.area, "Jordan"].filter(Boolean).join(", "));
    return `<article class="card ${o.status !== "shipping" ? "off" : ""}">
      <div class="card-h"><div class="who"><span class="ono num">#${esc(o.no)}</span><strong>${esc(o.customer_name)}</strong>
        <small class="num" dir="ltr" style="text-align:start">${esc(o.phone)}</small></div>
        <span class="pill ${o.status}">${esc(t(o.status))}</span></div>
      <div class="meta">${o.area ? `<span>${esc(t("area"))} : <b>${esc(o.area)}</b></span>` : ""}${o.due_date ? `<span>${esc(t("due"))} : <b>${esc(fmtDue(o.due_date))}</b></span>` : ""}${o.delivery_method ? `<span>${esc(t("deliveryMode"))} : <b>${esc(o.delivery_method)}</b></span>` : ""}</div>
      ${o.address ? `<div class="meta">${esc(t("address"))} : <b>${esc(o.address)}</b></div>` : ""}
      ${o.note ? `<div class="meta">${esc(t("note"))} : ${esc(o.note)}</div>` : ""}
      <div class="items">${(o.items || []).map(i => `<div><span>${esc(i.name)} × <span class="num">${esc(i.qty)}</span></span></div>`).join("")}</div>
      ${doneCash
        ? `<div class="sum"><span class="pill delivered">${esc(t("collected"))} ✓</span><span class="total num">${money(o.cash_collected)} ${esc(t("cur"))}</span></div>`
        : o.status === "refused" ? ""
        : `<div class="sum"><span>${o.paid ? `<span class="pill delivered">${esc(t("payPaid"))}</span>` : esc(t("drvToCollect"))}</span><span class="total num">${money(toCollect)} ${esc(t("cur"))}</span></div>`}
      ${o.status === "refused" && o.refuse_reason ? `<div class="meta err">${esc(t("reason"))} : ${esc(o.refuse_reason)}</div>` : ""}
      ${o.status === "shipping" ? `<div class="actions">
        ${tel ? `<a class="btn" href="tel:${esc(tel)}">${esc(t("drvCall"))}</a>` : ""}
        ${wa ? `<a class="btn wa" href="https://wa.me/${wa}" target="_blank" rel="noopener">${ico("wa", 17)}WhatsApp</a>` : ""}
        <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${esc(t("drvOpenMap"))}</a></div>
      ${isOpen ? (DRV.mode === "delivered"
        ? `<form class="pform drvform" data-id="${o.id}"><div class="field"><label for="dv-cash">${esc(t("drvCash"))}</label><input id="dv-cash" type="number" min="0" step="0.5" inputmode="decimal" class="num" value="${esc(DRV.cash)}"></div>
            <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost" data-act="drv-cancel">${esc(t("cancel"))}</button><span class="spacer"></span><button type="submit" class="btn primary" ${DRV.busy ? "disabled" : ""}>${esc(t("drvConfirm"))}</button></div></form>`
        : `<form class="pform drvform" data-id="${o.id}"><span class="lbl">${esc(t("drvReason"))}</span>
            <div class="seg">${t("drvReasons").split("|").map(r => `<button type="button" data-act="drv-reason" data-v="${esc(r)}" aria-pressed="${DRV.reason === r}">${esc(r)}</button>`).join("")}</div>
            <input id="dv-reason" value="${esc(DRV.reason)}" maxlength="200" aria-label="${esc(t("drvReason"))}">
            <div class="actions" style="border:0;padding:0"><button type="button" class="btn ghost" data-act="drv-cancel">${esc(t("cancel"))}</button><span class="spacer"></span><button type="submit" class="btn danger" ${DRV.busy ? "disabled" : ""}>${esc(t("drvConfirm"))}</button></div></form>`)
      : `<div class="actions drvbtns"><button class="btn primary big" data-act="drv-open" data-v="delivered" data-id="${o.id}">${esc(t("drvDelivered"))}</button>
          <button class="btn danger big" data-act="drv-open" data-v="refused" data-id="${o.id}">${esc(t("drvRefused"))}</button></div>`}`
      : ""}
    </article>`;
  };
  app.innerHTML = `<header class="top pubhead"><div class="brand"><h1>${esc(t("drvTitle"))}</h1>
      <span class="socials"><b class="shopname">${esc(D.shop.name)}</b><span>${esc(t("drvFor"))} : ${esc(D.driver.name)}</span></span></div>${langSwitch()}</header>
    <div class="actions" style="border:0;padding:0"><span class="spacer"></span><button class="btn" data-act="drv-refresh">${esc(t("drvRefresh"))} ↻</button></div>
    ${active.length ? `<div class="list">${active.map(card).join("")}</div>` : `<div class="empty">${esc(t("drvNone"))}</div>`}
    ${done.length ? `<h3 class="sec">${esc(t("drvDone"))}</h3>
      <div class="ledger num"><div class="rest"><span>${esc(t("drvTotal"))}</span><b>${money(cashToday)} ${esc(t("cur"))}</b></div></div>
      <div class="list">${done.map(card).join("")}</div>` : ""}
    <p class="powered">${esc(t("pubPowered"))}</p>`;
  const f = app.querySelector(".drvform");
  if (f) {
    f.addEventListener("input", e => { if (e.target.id === "dv-cash") DRV.cash = e.target.value; if (e.target.id === "dv-reason") DRV.reason = e.target.value; });
    f.addEventListener("submit", async e => {
      e.preventDefault(); if (DRV.busy) return; DRV.busy = true; renderDriver();
      const r = await sb.rpc("driver_update", {p_token:DRIVER_TOKEN, p_order:f.dataset.id, p_status:DRV.mode,
        p_cash:DRV.mode === "delivered" ? (+DRV.cash || 0) : null, p_reason:DRV.mode === "refused" ? DRV.reason : ""});
      DRV.busy = false;
      if (r.error) { console.error(r.error); toast(t("err")); renderDriver(); return; }
      toast(t("drvSaved")); DRV.open = null; DRV.mode = ""; await loadDriver();
    });
  }
}

/* ------------------------------------------------------------------ actions */
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  if (a === "close-bg" && e.target !== el) return;
  if (a !== "o-menu" && S.omenu) S.omenu = false;
  switch (a) {
    case "new-order": openOrderForm(); break;
    case "o-clear": S.q = ""; S.status = "all"; S.custFilter = null; render(); break;
    case "land-login": S.auth = {mode:"login", err:"", msg:"", busy:false}; S.view = "auth"; render(); scrollTo({top:0}); break;
    case "land-biz": S.auth = {mode:"signup", kind:"biz", err:"", msg:"", busy:false}; S.view = "auth"; render(); scrollTo({top:0}); break;
    case "to-landing": S.view = "landing"; render(); scrollTo({top:0}); break;
    case "v-style": { const r = await sb.from("profiles").update({theme_style:el.dataset.v}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("vitSaved")); break; }
    case "kind": S.auth.kind = el.dataset.v || ""; S.auth.err = ""; S.auth.msg = ""; if (!el.dataset.v && S.wl && S.wl.done) S.wl = null; render(); break;
    case "wl-set": { const id2 = el.dataset.id, v = el.dataset.v; const r = await sb.from("waitlist").update({status:v}).eq("id", id2).select().single();
      if (r.error) { toast(t("err")); break; } upsertLocal(S.admin.wait, r.data); render(); break; }
    case "wl-del": S.admin.wdel = el.dataset.id; render(); break;
    case "wl-del-no": S.admin.wdel = null; render(); break;
    case "wl-del-yes": { const r = await sb.from("waitlist").delete().eq("id", el.dataset.id); if (r.error) { toast(t("err")); break; }
      S.admin.wait = S.admin.wait.filter(x => x.id !== el.dataset.id); S.admin.wdel = null; render(); break; }
    case "wl-csv": exportWaitCsv(); break;
    case "open-order": S.oScroll = scrollY; S.oid = id; S.omenu = false; S.confirmDel = null; S.assign = null; render(); scrollTo({top:0}); break;
    case "o-back": S.oid = null; S.omenu = false; S.confirmDel = null; S.assign = null; render(); scrollTo({top:S.oScroll || 0}); break;
    case "o-menu": S.omenu = !S.omenu; render(); break;
    case "h-stock": S.tab = "stock"; S.stView = "list"; S.stFilter = ""; S.stFresh = false; render(); scrollTo({top:0}); break;
    case "lang":
      setLangLocal(el.dataset.l);
      if (DRIVER_TOKEN) { renderDriver(); break; }
      if (LEGAL_PAGE) { renderLegal(); break; }
      if (SHOP_SLUG) { renderPublic(); break; }
      if (S.view === "landing") { render(); break; }
      render();
      if (F && $("oform")) renderForm(); else if (C && $("cform")) renderCustForm();
      if (S.user && S.profile && S.view === "app") sb.from("profiles").update({lang}).eq("id", S.user.id).then(() => {});
      break;
    case "auth-mode": if (el.dataset.m === "signup" && S.auth.mode !== "signup") S.auth.kind = ""; S.auth.mode = el.dataset.m; S.auth.err = ""; S.auth.msg = ""; render(); break;
    case "logout": await sb.auth.signOut(); break;
    case "setup-prev": if (W && W.step > 1) { W.step--; W.err = ""; renderSetup(); } break;
    case "tab": S.tab = el.dataset.k; S.q = ""; S.stFresh = false; S.oid = null; S.assign = null; scrollTo({top:0}); S.confirmDel = null; if (S.tab !== "orders") S.custFilter = null; if (S.tab === "admin") S.admin.loaded = false; render(); break;
    case "stat": S.oid = null; S.status = S.tab === "orders" && S.status === el.dataset.s ? "all" : el.dataset.s; S.tab = "orders"; S.q = ""; render(); scrollTo({top:0}); break;
    case "chip": S.status = el.dataset.s; render(); break;
    case "tm-add": { const em = ($("tm-email").value || "").trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { toast(t("tmBadEmail")); break; }
      if (em === String(S.user.email || "").toLowerCase()) { toast(t("tmSelf")); break; }
      const r = await sb.from("team").insert({email:em}).select().single();
      if (r.error) { toast(r.error.code === "23505" ? t("tmDup") : t("err") + " [" + r.error.message + "]"); break; }
      S.team = (S.team || []).concat(r.data); render(); toast(t("tmAdded")); break; }
    case "tm-del": S.tmDel = id; render(); break;
    case "tm-del-no": S.tmDel = null; render(); break;
    case "tm-del-yes": { const r = await sb.from("team").delete().eq("id", id); if (r.error) { toast(t("err")); break; }
      S.team = S.team.filter(x => x.id !== id); S.tmDel = null; render(); break; }
    case "promo-new": S.prf = {code:"", kind:"percent", value:"10", min:"", ends:"", max:"", err:""}; render(); setTimeout(() => $("pf-code") && $("pf-code").focus(), 0); break;
    case "promo-cancel": S.prf = null; render(); break;
    case "promo-save": { const F = S.prf, code = String(F.code || "").trim().toUpperCase();
      if (!/^[A-Z0-9_-]{3,20}$/.test(code)) { F.err = t("prBadCode"); render(); break; }
      const body = {code, kind:F.kind, value:F.kind === "free_delivery" ? 0 : Math.max(0, +F.value || 0), min_total:Math.max(0, +F.min || 0), ends_on:F.ends || null, max_uses:+F.max > 0 ? Math.floor(+F.max) : null};
      if (F.kind === "percent") body.value = Math.min(100, body.value);
      const r = await sb.from("promo_codes").insert(body).select().single();
      if (r.error) { F.err = r.error.code === "23505" ? t("prDupe") : t("err") + " [" + r.error.message + "]"; render(); break; }
      S.promos = (S.promos || []).concat(r.data); S.prf = null; render(); toast(t("prSaved")); break; }
    case "promo-toggle": { const p = S.promos.find(x => x.id === id); const r = await sb.from("promo_codes").update({active:!p.active}).eq("id", id).select().single();
      if (r.error) { toast(t("err")); break; } upsertLocal(S.promos, r.data); render(); break; }
    case "promo-del": { const r = await sb.from("promo_codes").delete().eq("id", id); if (r.error) { toast(t("err")); break; } S.promos = S.promos.filter(x => x.id !== id); render(); break; }
    case "pf-free-save": { const v = $("pf-free").value.trim(); const r = await sb.from("profiles").update({free_delivery_min:v === "" ? null : Math.max(0, +v || 0)}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("profileSaved")); break; }
    case "pub-promo": { const code = ($("c-promo").value || "").trim(); if (!code) break; el.disabled = true;
      const r = await sb.rpc("check_promo", {p_slug:SHOP_SLUG, p_code:code, p_subtotal:pubSubtotal()}); const d = r.data || {};
      if (r.error || !d.ok) { PUB.promo = null; PUB.promoErr = d.reason === "expired" ? t("pubPromoExpired") : d.reason === "used_up" ? t("pubPromoUsed") : d.reason === "min" ? t("pubPromoMin") + " " + money(d.min_total) + " " + t("cur") : t("pubPromoBad"); }
      else { PUB.promo = d; PUB.promoErr = ""; } renderPublic(); break; }
    case "pub-promo-rm": PUB.promo = null; PUB.promoErr = ""; renderPublic(); break;
    case "receipt": { const o = S.orders.find(x => x.id === id); if (o) printReceipt(orderReceipt(o)); break; }
    case "trk-receipt": { const o = TRK.o; printReceipt({shop:o.shop, no:o.no, date:o.created_at, customer:o.first_name, area:o.area, items:o.items, delivery_fee:o.delivery_fee,
      delivery_method:o.delivery_method, discount:o.discount, payment:o.payment, paid:o.paid, status:o.status}); break; }
    case "copy-track": try { await navigator.clipboard.writeText(el.dataset.v); toast(t("trkCopied")); } catch (e) { prompt("", el.dataset.v); } break;
    case "im-open": openImport(); break;
    case "im-template": downloadTemplate().catch(e => { console.error(e); toast(t("err")); }); break;
    case "im-back": IMP = {step:"pick", err:""}; renderImport(); break;
    case "im-go": runImport(); break;
    case "dash-per": S.dash = el.dataset.v; render(); break;
    case "st-new": openStockForm(null); break;
    case "st-edit": openStockForm(id); break;
    case "st-del": SF.confirm = true; renderStockForm(); break;
    case "st-del-no": SF.confirm = false; renderStockForm(); break;
    case "st-del-yes": { const r = await sb.from("stock_items").delete().eq("id", SF.id); if (r.error) { toast(t("err")); break; }
      S.stock = S.stock.filter(x => x.id !== SF.id); closeModal(); SF = null; render(); break; }
    case "st-csv": exportStockCsv(); break;
    case "st-adj": openAdjust(id); break;
    case "st-buy": openAdjust(id, "purchase"); break;
    case "adj-kind": { const r0 = S.stock.find(x => x.id === SA.id); SA.kind = el.dataset.v; SA.err = ""; SA.qty = SA.kind === "count" && r0 ? String(Math.max(0, stPhys(r0))) : ""; renderAdjust(); break; }
    case "st-view": S.stView = el.dataset.v; S.mvItem = null; if (S.stView === "moves") S.moves = null; render(); break;
    case "st-flt": S.stFilter = S.stFilter === el.dataset.v ? "" : el.dataset.v; render(); break;
    case "st-hist": closeModal(); SA = null; S.stView = "moves"; S.mvItem = id; S.moves = null; S.stq = ""; render(); scrollTo({top:0}); break;
    case "mv-item": S.mvItem = id || null; render(); break;
    case "mv-csv": exportMovesCsv(); break;
    case "mv-order": S.oid = null; S.tab = "orders"; S.status = "all"; S.q = "#" + el.dataset.v; render(); scrollTo({top:0}); break;
    case "go-space": S.tab = "space"; S.q = ""; render(); scrollTo({top:0}); break;
    case "bell": S.oid = null; S.tab = "orders"; S.status = "all"; S.q = ""; markSeen(); render(); scrollTo({top:0, behavior:"smooth"}); break;
    case "clear-cust": S.custFilter = null; render(); break;
    case "toggle-paid": {
      const o = S.orders.find(x => x.id === id); if (!o) return; el.disabled = true;
      await guarded(async () => { upsertLocal(S.orders, must(await sb.from("orders").update({paid:!o.paid}).eq("id", id).select().single())); }, t("updated"));
      render(); break; }
    case "ship-cancel": S.assign = null; render(); break;
    case "ship-confirm": {
      const sel = $("as-" + id), did = sel ? sel.value : "";
      S.assign = null;
      await guarded(async () => { upsertLocal(S.orders, must(await sb.from("orders").update({status:"shipping", driver_id:did || null}).eq("id", id).select().single())); }, t("updated"));
      render(); break; }
    case "new-driver": openDriverForm(null); break;
    case "edit-driver": openDriverForm(id); break;
    case "drv-del": DF.confirm = true; renderDriverForm(); break;
    case "drv-del-no": DF.confirm = false; renderDriverForm(); break;
    case "drv-del-yes": {
      const did = DF.id;
      const ok = await guarded(async () => { must(await sb.from("drivers").delete().eq("id", did)); S.drivers = S.drivers.filter(d => d.id !== did); S.orders.forEach(o => { if (o.driver_id === did) o.driver_id = null; }); }, t("deleted"));
      if (ok) { closeModal(); DF = null; render(); } break; }
    case "new-token": {
      el.disabled = true;
      await guarded(async () => { const tok = must(await sb.rpc("driver_new_token", {p_driver:id})); const d = S.drivers.find(x => x.id === id); if (d) d.token = tok; }, t("newLinkOk"));
      render(); break; }
    case "settle": {
      el.disabled = true;
      await guarded(async () => {
        const rows = must(await sb.from("orders").update({cash_settled:true}).eq("driver_id", id).eq("status", "delivered").eq("cash_settled", false).select());
        (rows || []).forEach(r => upsertLocal(S.orders, r));
      }, t("settled"));
      render(); break; }
    case "drv-open": { DRV.open = id; DRV.mode = el.dataset.v; const o = (DRV.data.orders || []).find(x => x.id === id);
      DRV.cash = o && !o.paid ? String(+o.total) : "0"; DRV.reason = ""; renderDriver(); break; }
    case "drv-cancel": DRV.open = null; DRV.mode = ""; renderDriver(); break;
    case "drv-reason": DRV.reason = el.dataset.v; renderDriver(); break;
    case "drv-refresh": loadDriver(); break;
    case "advance": case "back": {
      const o = S.orders.find(x => x.id === id); if (!o) return;
      const s = a === "advance" ? NEXT[o.status] : PREV[o.status]; if (!s) return;
      if (s === "shipping" && a === "advance" && S.drivers.some(d => d.active)) { if (S.oid !== id) S.oScroll = scrollY; S.assign = id; S.oid = id; render(); scrollTo({top:0}); return; }
      el.disabled = true;
      const body = {status:s};
      if (s === "pending") { body.driver_id = null; body.refuse_reason = ""; }
      await guarded(async () => { upsertLocal(S.orders, must(await sb.from("orders").update(body).eq("id", id).select().single())); }, t("updated"));
      render(); break; }
    case "del": S.confirmDel = id; render(); break;
    case "del-no": S.confirmDel = null; render(); break;
    case "del-yes": S.confirmDel = null;
      await guarded(async () => { must(await sb.from("orders").delete().eq("id", id)); S.orders = S.orders.filter(o => o.id !== id); if (S.oid === id) S.oid = null; }, t("deleted"));
      render(); break;
    case "cust-orders": S.oid = null; S.tab = "orders"; S.custFilter = id; S.status = "all"; S.q = ""; render(); break;
    case "new-cust": openCustForm(null); break;
    case "edit-cust": openCustForm(id); break;
    case "cust-del": C.confirm = true; renderCustForm(); break;
    case "cust-del-no": C.confirm = false; renderCustForm(); break;
    case "cust-del-yes": {
      const cid = C.id;
      const ok = await guarded(async () => { must(await sb.from("customers").delete().eq("id", cid)); S.customers = S.customers.filter(c => c.id !== cid); S.orders.forEach(o => { if (o.customer_id === cid) o.customer_id = null; }); }, t("deleted"));
      if (ok) { closeModal(); render(); } break; }
    case "add-line": F.items.push({name:"", qty:1, price:""}); renderForm(); { const n = $("f-it-n-" + (F.items.length - 1)); if (n) n.focus(); } break;
    case "rm-line": if (F.items.length > 1) { F.items.splice(+el.dataset.i, 1); renderForm(); } break;
    case "pay": F.payment = el.dataset.v; renderForm(); break;
    case "new-prod": openProdForm(null); break;
    case "edit-prod": openProdForm(id); break;
    case "toggle-prod": {
      const p = S.products.find(x => x.id === id); if (!p) return;
      await guarded(async () => { upsertLocal(S.products, must(await sb.from("products").update({available:!p.available}).eq("id", id).select().single())); });
      render(); break; }
    case "pr-img-del": PR.images.splice(+el.dataset.i, 1); renderProdForm(); break;
    case "prod-del": PR.confirm = true; renderProdForm(); break;
    case "prod-del-no": PR.confirm = false; renderProdForm(); break;
    case "prod-del-yes": {
      const pid = PR.id;
      const ok = await guarded(async () => { must(await sb.from("products").delete().eq("id", pid)); S.products = S.products.filter(p => p.id !== pid); }, t("deleted"));
      if (ok) { closeModal(); PR = null; render(); } break; }
    case "pub-qty": { if (+el.dataset.d > 0) { const pq = PUB.products.find(x => x.id === id); if (pq) fbqT("AddToCart", {content_ids:[id], content_name:pq.name, value:+pq.price}); } }
    // falls through
    case "pub-qty-x": { const d = +el.dataset.d, pp = PUB.products.find(x => x.id === id); if (d > 0 && pp && prodLeft(pp) <= 0) break; PUB.qty[id] = Math.max(0, Math.min(99, (PUB.qty[id] || 0) + d)); if (!PUB.qty[id]) delete PUB.qty[id]; renderPublic(); break; }
    case "pub-pay": PUB.payment = el.dataset.v; renderPublic(); break;
    case "pub-opt": PV = null; openOptSheet(id); break;
    case "pub-view": openPubView(id); break;
    case "scroll-to": e.preventDefault(); { const tg = document.getElementById(el.dataset.v); if (tg) tg.scrollIntoView({behavior:"smooth", block:"start"}); } break;
    case "card-pay": el.disabled = true; await startCardPay(el.dataset.v); el.disabled = false; break;
    case "cd-save": { const on = $("cd-on").checked, profRaw = ($("cd-prof").value || "").trim(), prof = profRaw.replace(/\s/g, ""), key = ($("cd-key").value || "").trim();
      if (prof && !/^\d{3,12}$/.test(prof)) { toast(t("cardProfErr")); $("cd-prof").focus(); break; }
      if (key && !/^S[A-Z0-9-]{19,}$/i.test(key)) { toast(t("cardKeyErr")); $("cd-key").value = ""; $("cd-key").focus(); break; }
      if (on && !prof) { toast(t("cardProfErr")); break; }
      if (key) { const k = await sb.from("seller_secrets").upsert({seller_id:S.user.id, paytabs_server_key:key.slice(0, 200), updated_at:new Date().toISOString()});
        if (k.error) { toast(t("err") + " [" + k.error.message + "]"); break; } S.cardStatus = {has_key:true}; }
      const r = await sb.from("profiles").update({card_enabled:on, paytabs_profile:prof}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("cardSaved")); break; }
    case "ship-save": { const co = $("sh-co-" + id).value, ref = ($("sh-ref-" + id).value || "").trim().slice(0, 60);
      await guarded(async () => { upsertLocal(S.orders, must(await sb.from("orders").update({ship_company:co, ship_ref:ref}).eq("id", id).select().single())); }, t("updated")); render(); break; }
    case "cr-open": openCourier(); break;
    case "cr-csv": courierCsv(); break;
    case "cr-labels": closeModal(); printLabels(); break;
    case "rp-save": { const r = await sb.from("profiles").update({return_policy:($("rp-txt").value || "").trim().slice(0, 800)}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; toast(t("rpSaved")); break; }
    case "exp-m": S.expMonth = el.dataset.v; render(); break;
    case "exp-new": openExpense(null); break;
    case "exp-edit": openExpense(id); break;
    case "exp-cat": EX.category = el.dataset.v; renderExpForm(); break;
    case "exp-del": EX.confirm = true; renderExpForm(); break;
    case "exp-del-no": EX.confirm = false; renderExpForm(); break;
    case "exp-del-yes": { const r = await sb.from("expenses").delete().eq("id", EX.id); if (r.error) { toast(t("err")); break; }
      S.expenses.rows = S.expenses.rows.filter(x => x.id !== EX.id); closeModal(); EX = null; render(); break; }
    case "rv-star": TRK.rate = +el.dataset.v; TRK.rverr = ""; renderTrack(); break;
    case "rv-send": { if (!TRK.rate) break; el.disabled = true; const r = await sb.rpc("add_review", {p_token:TRACK_TOKEN, p_rating:TRK.rate, p_comment:(TRK.rvc || "").trim()});
      if (r.error) { TRK.rverr = t("err"); renderTrack(); break; } TRK.o.review = {rating:TRK.rate, comment:TRK.rvc}; renderTrack(); toast(t("rvThanks")); break; }
    case "rv-vis": { const rv = (S.reviews && S.reviews.rows || []).find(x => x.id === id); if (!rv) break;
      const r = await sb.from("reviews").update({visible:!rv.visible}).eq("id", id).select().single(); if (r.error) { toast(t("err")); break; } upsertLocal(S.reviews.rows, r.data); render(); break; }
    case "rv-ask": { const o = S.orders.find(x => x.id === id), wa = o && waNumber(o.phone); if (!wa) break;
      const P = S.profile || {}, msg = t("rvAskMsg").replace("{name}", (o.customer_name || "").split(" ")[0]).replace("{shop}", P.shop_name || "") + "\n" + trackUrl(o.track_token);
      window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(msg), "_blank", "noopener"); break; }
    case "bc-open": openBroadcast(); break;
    case "bc-tpl": BC.msg = t(el.dataset.v); renderBroadcast(); break;
    case "bc-sent": BC.sent[id] = true; setTimeout(renderBroadcast, 400); break;
    case "bc-copy": { const nums = bcList().map(c => c.phone).join("\n"); try { await navigator.clipboard.writeText(nums); toast(t("bcCopied")); } catch (e) { prompt("", nums); } break; }
    case "px-save": { const v = ($("px-id").value || "").replace(/\D/g, ""); if (v && (v.length < 10 || v.length > 20)) { toast(t("pxErr")); break; }
      const tv = ($("tt-px").value || "").trim(); if (tv && !/^[A-Za-z0-9]{8,40}$/.test(tv)) { toast(t("ttPxErr")); break; }
      const r = await sb.from("profiles").update({fb_pixel:v, tt_pixel:tv}).eq("id", S.user.id).select().single(); if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("pxSaved")); break; }
    case "dp-save": { const lead = Math.max(0, Math.min(60, Math.floor(+$("dp-lead").value || 0))), capv = $("dp-cap").value.trim(), cap = capv === "" ? null : Math.max(1, Math.min(500, Math.floor(+capv || 1)));
      const sl = [...new Set($("dp-slots").value.split(/[,،;\n]+/).map(x => x.trim()).filter(Boolean))].slice(0, 8).map(x => x.slice(0, 30));
      const r = await sb.from("profiles").update({lead_days:lead, daily_cap:cap, time_slots:sl}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("dispoSaved")); break; }
    case "vac-on": { const u = $("vac-until").value; if (!u) { toast(t("vacNeedDate")); $("vac-until").focus(); break; }
      const r = await sb.from("profiles").update({vacation_until:u, vacation_msg:$("vac-msg").value.trim().slice(0, 200)}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("vacSaved")); break; }
    case "vac-off": { const r = await sb.from("profiles").update({vacation_until:null, vacation_msg:""}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err")); break; } S.profile = r.data; render(); toast(t("vacEnded")); break; }
    case "pub-slot": PUB.slot = el.dataset.v; PUB.ferr = ""; renderPublic(); break;
    case "pv-go": { const g = $("pv-gal"); if (g) g.scrollTo({left:(lang === "ar" ? -1 : 1) * +el.dataset.i * g.clientWidth, behavior:"smooth"}); break; }
    case "pv-qty": { if (!PV) break; const pp = PUB.products.find(x => x.id === PV.id), d = +el.dataset.d; if (d > 0 && prodLeft(pp) <= 0) break;
      PUB.qty[PV.id] = Math.max(0, Math.min(99, (PUB.qty[PV.id] || 0) + d)); if (!PUB.qty[PV.id]) delete PUB.qty[PV.id]; renderPublic(); renderPubView(); break; }
    case "pv-add": { if (!PV) break; if (PUB.qty[PV.id]) { closeModal(); PV = null; const f = $("pubform"); if (f) f.scrollIntoView({behavior:"smooth", block:"start"}); break; }
      const pp = PUB.products.find(x => x.id === PV.id); if (prodLeft(pp) <= 0) break; PUB.qty[PV.id] = 1; renderPublic(); renderPubView(); toast(t("pubAdded")); break; }
    case "pub-share": { const u = shopUrl(SHOP_SLUG), ti = PUB.shop ? PUB.shop.name : "Daftar";
      try { if (navigator.share) { await navigator.share({title:ti, url:u}); break; } } catch (e) { break; }
      try { await navigator.clipboard.writeText(u); toast(t("copied")); } catch (e) { prompt("", u); } break; }
    case "v-theme": { const r = await sb.from("profiles").update({theme_color:el.dataset.v}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("vitSaved")); break; }
    case "v-save": { const ab = ($("v-about") || {}).value || ""; const r = await sb.from("profiles").update({about:ab.trim().slice(0, 600)}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; toast(t("vitSaved")); break; }
    case "push-on": el.disabled = true; await pushOn(); break;
    case "push-off": await pushOff(); break;
    case "pub-cat": PUB.cat = el.dataset.v || ""; renderPublic(); break;
    case "pub-dsel": PUB.dsel = +el.dataset.i; renderPublic(); break;
    case "proof": { const w = window.open("", "_blank"); const r = await sb.storage.from("payment-proofs").createSignedUrl(el.dataset.v, 300);
      if (r.error || !r.data) { if (w) w.close(); toast(t("err")); } else if (w) w.location = r.data.signedUrl; else location.href = r.data.signedUrl; break; }
    case "do-add": S.dopts.push({n:"", p:""}); render(); break;
    case "do-del": S.dopts.splice(+el.dataset.i, 1); render(); break;
    case "do-save": { const clean = S.dopts.map(d => ({n:String(d.n || "").trim().slice(0, 60), p:Math.max(0, Math.round((parseFloat(d.p) || 0) * 1000) / 1000)})).filter(d => d.n).slice(0, 5);
      const r = await sb.from("profiles").update({delivery_options:clean}).eq("id", S.user.id).select().single();
      if (r.error) { console.error(r.error); toast(t("err") + " [" + r.error.message + "]"); break; }
      S.profile = r.data; S.dopts = null; render(); toast(t("dOptsSaved")); break; }
    case "pub-line-del": PUB.lines.splice(+el.dataset.i, 1); renderPublic(); break;
    case "os-pick": { const g = +el.dataset.og, c = +el.dataset.oc, grp = PUB.products.find(x => x.id === OS.pid).options[g];
      const cur = OS.sel[g] || []; OS.sel[g] = grp.t === "one" ? [c] : grp.t === "opt" ? (cur.includes(c) ? [] : [c]) : (cur.includes(c) ? cur.filter(x => x !== c) : cur.concat(c)); OS.err = ""; renderOptSheet(); break; }
    case "os-unpick": { const g = +el.dataset.og, c = +el.dataset.oc; OS.sel[g] = (OS.sel[g] || []).filter(x => x !== c); renderOptSheet(); break; }
    case "os-grp": OS.open[+el.dataset.og] = !OS.open[+el.dataset.og]; renderOptSheet(); break;
    case "os-qty": OS.qty = Math.max(1, Math.min(99, osMax(), OS.qty + +el.dataset.d)); renderOptSheet(); break;
    case "os-add": optSheetAdd(); break;
    case "opt-add-group": PR.options.push({n:"", t:el.dataset.v, c:[{n:"", p:""}]}); renderProdForm(); break;
    case "opt-del-group": PR.options.splice(+el.dataset.og, 1); renderProdForm(); break;
    case "opt-add-choice": PR.options[+el.dataset.og].c.push({n:"", p:""}); renderProdForm(); break;
    case "opt-del-choice": { const g = PR.options[+el.dataset.og]; g.c.splice(+el.dataset.oc, 1); if (!g.c.length) PR.options.splice(+el.dataset.og, 1); renderProdForm(); break; }
    case "pub-go": { fbqT("InitiateCheckout", {value:pubSubtotal(), num_items:pubCount()}); }
    // falls through
    case "pub-go-x": { const f = $("pubform"); if (f) f.scrollIntoView({behavior:"smooth", block:"start"}); break; }
    case "pub-again": PUB.sent = null; renderPublic(); break;
    case "trk-reorder": { const o = TRK.o; try { sessionStorage.setItem("daftar-reorder", JSON.stringify({slug:o.shop.slug, items:(o.items || []).filter(i => i.pid)})); } catch (e) {}
      location.href = shopUrl(o.shop.slug); break; }
    case "qr-open": openQR(); break;
    case "qr-png": qrPng(); break;
    case "qr-print": closeModal(); qrPrint(); break;
    case "fz-add": if (FZ.length < 60) FZ.push({city:"", area:"", m:0}); render(); break;
    case "fz-del": FZ.splice(+el.dataset.i, 1); render(); break;
    case "ru-save": { const mv = $("ru-min").value.trim(), mn = mv === "" ? null : Math.max(0, Math.min(10000, +mv || 0));
      const zs = []; const seen = new Set(); FZ.forEach(z => { if (!z.city) return; const a = z.area ? z.city + SEP + z.area : z.city; if (seen.has(a)) return; seen.add(a); zs.push({a, m:Math.max(0, Math.round((+z.m || 0) * 1000) / 1000)}); });
      const r = await sb.from("profiles").update({min_order:mn, free_zones:zs}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; FZ = null; FZMIN = undefined; render(); toast(t("rulesSaved")); break; }
    case "ly-save": { let L = null;
      if ($("ly-on").checked) { const n = Math.floor(+$("ly-n").value || 0), kind = $("ly-kind").value, v = $("ly-v") ? +$("ly-v").value : 0;
        if (n < 2 || n > 50 || (kind !== "free_delivery" && !(v > 0)) || (kind === "percent" && v > 100)) { toast(t("loyErr")); break; }
        L = {n, kind, value:kind === "free_delivery" ? 0 : Math.round(v * 1000) / 1000}; }
      const r = await sb.from("profiles").update({loyalty:L}).eq("id", S.user.id).select().single();
      if (r.error) { toast(t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; S.loyOn = null; S.loyKind = null; render(); toast(t("loySaved")); break; }
    case "tier-add": PR.tiers = (PR.tiers || []).concat({q:"", p:""}); PR.openMore = true; renderProdForm(); break;
    case "tier-del": PR.tiers.splice(+el.dataset.i, 1); renderProdForm(); break;
    case "cat-export": catalogCsv(); break;
    case "ai-desc": aiDescribe(); break;
    case "rp-open": openReport(); break;
    case "rp-print": { const d = reportData(RP.y, RP.m); closeModal(); printArea(reportHTML(d)); break; }
    case "cf-ok": { const o = S.orders.find(x => x.id === id); if (!o) break;
      await guarded(async () => { upsertLocal(S.orders, must(await sb.from("orders").update({confirmed_at:new Date().toISOString()}).eq("id", id).select().single())); }, t("cfDone")); render(); break; }
    case "dm-save": { const v = ($("dm-v").value || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
      if (v && !/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(v)) { toast(t("dmErr")); break; }
      const r = await sb.from("profiles").update({custom_domain:v || null}).eq("id", S.user.id).select().single();
      if (r.error) { toast(/duplicate|unique/i.test(r.error.message) ? t("dmTaken") : t("err") + " [" + r.error.message + "]"); break; } S.profile = r.data; render(); toast(t("dmSaved")); break; }
    case "gift-print": { const o = S.orders.find(x => x.id === id); if (o) printGift(o); break; }
    case "close": case "close-bg": closeModal(); break;
    case "copy": {
      const v = el.dataset.v, code = el.parentElement.querySelector("code");
      try { await navigator.clipboard.writeText(v); toast(t("copied")); }
      catch (err) { if (code) { const r = document.createRange(); r.selectNodeContents(code); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } }
      break; }
    case "paid": {
      el.disabled = true;
      await guarded(async () => { S.payments.unshift(must(await sb.from("payments").insert({months:S.subMonths || 1, amount:1, ref:($("p-ref") ? $("p-ref").value : "").trim()}).select().single())); }, t("subPaidOk"));
      render(); break; }
    case "admin-view": S.admin.view = el.dataset.v; render(); break;
    case "admin-go": S.admin.view = el.dataset.v === "pays" ? "pays" : "sellers"; if (el.dataset.v !== "pays") S.admin.filter = el.dataset.v; render(); break;
    case "admin-filter": S.admin.filter = el.dataset.v; render(); break;
    case "admin-open": S.admin.open = S.admin.open === id ? null : id; render(); break;
    case "admin-csv": exportSellersCsv(); break;
    case "seller-set": {
      el.disabled = true;
      const f = el.dataset.f, args = {p_seller:id, p_approved:null, p_active:null, p_add_days:0};
      if (f === "approve") args.p_approved = true;
      if (f === "suspend") args.p_active = false;
      if (f === "reactivate") args.p_active = true;
      if (f === "month") args.p_add_days = 30;
      await guarded(async () => { must(await sb.rpc("admin_set_seller", args)); }, t("sellerUpdated"));
      S.admin.loaded = false; render(); break; }
    case "seller-del": S.admin.del = id; render(); break;
    case "seller-del-no": S.admin.del = null; render(); break;
    case "seller-del-yes": {
      el.disabled = true; S.admin.del = null;
      await guarded(async () => {
        try { const st = sb.storage.from("product-images"); const {data:files} = await st.list(id, {limit:1000});
          if (files && files.length) await st.remove(files.map(f => id + "/" + f.name)); } catch (e) {}
        must(await sb.rpc("admin_delete_seller", {p_seller:id}));
      }, t("sellerDeleted"));
      S.admin.loaded = false; render(); break; }
    case "pay-set": {
      el.disabled = true;
      await guarded(async () => { must(await sb.from("payments").update({status:el.dataset.v}).eq("id", id)); }, t("updated"));
      S.admin.loaded = false; render(); break; }
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("modal").innerHTML) closeModal(); });
$("fab").addEventListener("click", openOrderForm);
async function pullRefresh() {
  await Promise.all([refreshOrders(), refreshStock(), sb.from("products").select("*").eq("seller_id", S.shopId).order("sort").order("created_at").then(r => { if (!r.error && r.data) S.products = r.data; })]).catch(e => console.error(e));
  S.moves = null; render(); toast(t("refreshed"));
}
(function () {
  let y0 = null, ind = null, busy = false;
  const can = () => S.view === "app" && !busy && scrollY <= 0 && !($("modal") && $("modal").innerHTML.trim());
  document.addEventListener("touchstart", e => { y0 = can() && e.touches.length === 1 ? e.touches[0].clientY : null; }, {passive:true});
  document.addEventListener("touchmove", e => {
    if (y0 == null) return; const d = e.touches[0].clientY - y0;
    if (d <= 8 || scrollY > 0) { if (ind) { ind.remove(); ind = null; } return; }
    if (!ind) { ind = document.createElement("div"); ind.className = "ptr"; ind.innerHTML = ico("refresh", 22); document.body.appendChild(ind); }
    const k = Math.min(d, 110); ind.style.transform = `translate(-50%, ${k * 0.7}px) rotate(${k * 3}deg)`; ind.style.opacity = Math.min(1, d / 60); ind.classList.toggle("ready", d > 80);
  }, {passive:true});
  document.addEventListener("touchend", async () => {
    y0 = null; if (!ind) return; const el = ind; ind = null;
    if (!el.classList.contains("ready")) { el.remove(); return; }
    busy = true; el.classList.add("spin"); el.style.transform = "translate(-50%, 50px)";
    try { await pullRefresh(); } finally { busy = false; el.remove(); }
  });
  const off = () => { let b = document.getElementById("offbar"); if (navigator.onLine) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("div"); b.id = "offbar"; b.setAttribute("role", "status"); document.body.appendChild(b); } b.innerHTML = ico("wifi", 16) + " " + esc(t("offline")); };
  addEventListener("online", () => { off(); if (S.view === "app") pullRefresh(); }); addEventListener("offline", off); off();
})();

/* ------------------------------------------------------------------ démarrage */
const CFG = window.DAFTAR_CONFIG || {};
if (LEGAL_PAGE) { renderLegal(); } else if (!window.supabase || !CFG.SUPABASE_URL || /VOTRE-PROJET/.test(CFG.SUPABASE_URL) || !CFG.SUPABASE_ANON_KEY || /COLLEZ/.test(CFG.SUPABASE_ANON_KEY)) {
  S.view = "config"; render();
} else { bootMain(); }
// domaine personnel d'une vendeuse (ex. rana-sweets.com) : on ouvre directement sa vitrine
async function bootMain() {
  const host = location.hostname.toLowerCase();
  if (!SHOP_SLUG && !DRIVER_TOKEN && !TRACK_TOKEN && !/[?&]login/.test(location.search) && !/(^|\.)(netlify\.app|workers\.dev)$|^localhost$|^127\.|^\[/.test(host) && host !== String(CFG.MAIN_HOST || "").toLowerCase()) {
    try { const tmp = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {auth:{persistSession:false, autoRefreshToken:false, detectSessionInUrl:false}});
      const r = await tmp.rpc("shop_by_domain", {p_host:host}); if (!r.error && r.data) SHOP_SLUG = String(r.data); } catch (e) { console.error(e); }
  }
  sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, (SHOP_SLUG || DRIVER_TOKEN || TRACK_TOKEN) ? {auth:{persistSession:false, autoRefreshToken:false, detectSessionInUrl:false}} : undefined);
  if (DRIVER_TOKEN) { loadDriver(); setInterval(() => { if (!document.hidden && DRV && !DRV.open) loadDriver(); }, 60000); }
  else if (TRACK_TOKEN) { loadTrack(); setInterval(() => { if (!document.hidden) loadTrack(); }, 60000); document.addEventListener("visibilitychange", () => { if (!document.hidden) loadTrack(); }); }
  else if (SHOP_SLUG) { loadPublic(); } else {
  render();
  sb.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") { recovering = true; S.user = session ? session.user : null; S.view = "recovery"; S.auth.err = ""; S.auth.msg = ""; render(); return; }
    if (event === "TOKEN_REFRESHED" || event === "USER_UPDATED") { if (session) S.user = session.user; return; }
    if (session && session.user) {
      S.user = session.user; try { localStorage.setItem("daftar-was-user", "1"); } catch (e) {}
      if (loadedFor !== session.user.id) { loadedFor = session.user.id; setTimeout(loadAll, 0); }
    } else {
      S.user = null; S.profile = null; loadedFor = null; W = null; F = null; C = null; closeModal();
      S.orders = []; S.customers = []; S.payments = []; S.products = []; clearInterval(pollTimer); S.auth = {mode:"login", err:"", msg:"", busy:false}; S.view = (matchMedia("(display-mode: standalone)").matches || /[?&]login/.test(location.search)) ? "auth" : "landing"; render();
    }
  });
  }
}
})();
