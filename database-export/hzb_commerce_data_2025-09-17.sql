-- Export SQL HZB Commerce
-- Date: 2025-09-17T19:14:38.966Z
-- Version: 1.0.0

-- Désactiver les contraintes temporairement
SET session_replication_role = replica;

-- Vider les tables existantes
TRUNCATE TABLE commercants, pages, homepage_sections, site_config, contact_messages RESTART IDENTITY CASCADE;

-- COMMERCANTS
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c6c72d6c-085d-4c8d-90b9-d030817164bb', '39TH STREET', '', '25 Rue Notre Dame
59190 Hazebrouck
FR', '03.28.49.72.55', 'lecigne.amelie59@orange.fr', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.819Z', '2025-09-17T18:16:53.819Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('a25560fc-9b20-4900-b08c-26b4ba449b7e', 'AFFLELOU (CENTRE CIAL LECLERC)', '', '69 Rue du Milieu
59190 Hazebrouck
FR', '03 28 40 36 65', 'clhz@afflelou.net', '', NULL, 'OPTICIEN', 'null', 'active', '2025-09-17T18:16:53.859Z', '2025-09-17T18:16:53.859Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d4ec506a-24ac-4812-9fbe-2ae170be0773', 'AGENCE EVENEMENTIELLE ABRACADABRA', '', '131 bis Rue de Sercus
59190 Hazebrouck
FR', '', 'agence.abracadabra@gmail.com', '', NULL, 'EVENEMENTIEL', 'null', 'active', '2025-09-17T18:16:53.835Z', '2025-09-17T18:16:53.835Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('11600767-b1b3-4fce-a46a-fce12f3bb910', 'ARBELL', '', '13 Rue du Maréchal Leclerc
Hazebrouck 59190
FR', '', 'jp.bryselbout@wanadoo.fr', '', NULL, 'CHAUSSURES', 'null', 'active', '2025-09-17T18:16:53.807Z', '2025-09-17T18:16:53.807Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('989d830e-bcd5-449a-831a-50fd4acd286b', 'ARMURERIE PAUL EVERWYN', '', '2 Rue de la Bourse
59190 Hazebrouck
FR', '03 28 41 90 47', 'paul.everwyn@orange.fr', '', NULL, 'ARMURERIE', 'null', 'active', '2025-09-17T18:16:53.736Z', '2025-09-17T18:16:53.736Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('73fb5228-ab1e-41e8-9605-b739b68b8fae', 'ATOL LES OPTICIENS', '', '15 Place du Général de Gaulle
59190 Hazebrouck
FR', '03 28 41 81 35', 'atol-hazebrouck@orange.fr', '', NULL, 'OPTICIEN', 'null', 'active', '2025-09-17T18:16:53.857Z', '2025-09-17T18:16:53.857Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('23a482f2-c2c5-46a3-a787-b869af3a6964', 'AU BUREAU', '', 'Chem. de Spillemacker
59190 Hazebrouck
FR', '', 'aubureau.damien@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.900Z', '2025-09-17T18:16:53.900Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('1d07478f-4da6-4f8b-9d24-a1315c62970b', 'Au Canon d''Or', '', '6 Rue de la Bourse
59190 Hazebrouck
FR', '03 28 41 05 71', 'tomcanondor@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.899Z', '2025-09-17T18:16:53.899Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('bb49c694-85c9-4d00-b24d-1eb0fdbf7ffb', 'Auto-Ecole ECE-CHERMEUX', '', '24 Rue de la Gare
59190 Hazebrouck
FR', '', 'emmanuelchermeuxbureau@hotmail.fr', '', NULL, 'AUTO ECOLE', 'null', 'active', '2025-09-17T18:16:53.744Z', '2025-09-17T18:16:53.744Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('cbaba854-1489-4e0a-b14f-12eab65cf37d', 'AUX 3 CHOCOLATS', '', '119 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 44 37 40', 'aux3chocolats@gmail.com', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.781Z', '2025-09-17T18:16:53.781Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('2ad0b184-b9a4-44a2-a2b4-99056db4e972', 'BANQUE CIC', '', '27 Place du Général de Gaulle
59190 Hazebrouck
FR', '03 28 50 08 21', 'gauthier.bailleul@cic.fr', '', NULL, 'BANQUE', 'null', 'active', '2025-09-17T18:16:53.747Z', '2025-09-17T18:16:53.747Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('891411f1-9404-4e95-9315-abaec4e0aa80', 'BASTIDE Le confort médical', '', '294 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 42 25 83', 'info@bastide-saintomer.com', '', NULL, 'MEDICAL', 'null', 'active', '2025-09-17T18:16:53.852Z', '2025-09-17T18:16:53.852Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c59049a0-533c-4969-a7ae-52b7ad68e6fc', 'BIO AMBIANCE - BioCoop', '', '6 Avenue de la Haute Loge
59190 Hazebrouck
FR', '03.28.41.31.40', 'bioambiance@orange.fr', '', NULL, 'BIO', 'null', 'active', '2025-09-17T18:16:53.774Z', '2025-09-17T18:16:53.774Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('4e4831eb-0564-4043-8dd3-4773c118de09', 'Bloemen By Célia', '', '5 Rue du Dr César Charles Samsoen
59190 Hazebrouck
FR', '03 28 43 19 88', 'bloemenbycelia@gmail.com', '', NULL, 'FLEURISTE', 'null', 'active', '2025-09-17T18:16:53.836Z', '2025-09-17T18:16:53.836Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('210fd3ca-e758-482b-a3ed-40caa4cbc178', 'BOUCHERIE DEBRUYNE', '', '1 Rue de la Sous-Préfecture
59190 Hazebrouck
FR', '09 74 56 68 16', 'boucheriedebruyne@orange.fr', '', NULL, 'BOUCHERIE', 'null', 'active', '2025-09-17T18:16:53.779Z', '2025-09-17T18:16:53.779Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('6d8ab4f7-6ac9-4692-a641-6e8562eb246b', 'BOULANGERIE DESCAMPS', '', '17 Rue de la Clef
59190 Hazebrouck
FR', '03.28.41.88.38', 'descampsfrancois@wanadoo.fr', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.783Z', '2025-09-17T18:16:53.783Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('8fe9ccae-7b80-4762-9920-ae7ad23abbdc', 'BOULANGERIE HOUCKE', '', '7 Rue du Dr César Charles Samsoen
59190 Hazebrouck
FR', '03 28 41 62 05', 'sandra.houcke@orange.fr', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.789Z', '2025-09-17T18:16:53.789Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d0dafe77-1a39-44d2-a48c-39013c1352d0', 'BOWLING DES FLANDRES', '', 'Avenue de Saint-Omer
59190 Hazebrouck
FR', '03 28 42 28 28', 'hazebrouck@loisiflandres.com', 'https://loisiflandres.com', NULL, 'LOISIRS', 'null', 'active', '2025-09-17T18:16:53.851Z', '2025-09-17T18:16:53.851Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('3d5dbbcb-6212-4ca4-ae98-257ece89be81', 'BROUCKE VANBECELAERE', '', '68 Rue de Thérouanne
59190 Hazebrouck
FR', '03.28.41.92.48', 'boucherietraiteurbroucke@gmail.com', '', NULL, 'BOUCHERIE', 'null', 'active', '2025-09-17T18:16:53.775Z', '2025-09-17T18:16:53.775Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('34a1c359-2ed0-410a-972c-da28dc8ec1f3', 'BV FERMETURES', '', '42 Route nationale
59190 Hazebrouck
FR', '03 28 48 80 46', 'bv-fermetures34@orange.fr', '', NULL, 'AGENCEMENT INTERIEUR', 'null', 'active', '2025-09-17T18:16:53.715Z', '2025-09-17T18:16:53.715Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('17ea9583-73b2-4d95-8f0a-13f553555e3c', 'CAFE DE PARIS', '', '43 Place du Général de Gaulle
59190 Hazebrouck
FR', '', 'daljcouple@gmail.com', '', NULL, 'BAR', 'null', 'active', '2025-09-17T18:16:53.764Z', '2025-09-17T18:16:53.764Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('f86a7a44-21d4-4037-bdc2-9df045bb3d6d', 'CAMARA STUDIO MOFFELEIN', '', '31 Rue Nationale
59190 Hazebrouck
FR', '03.28.41.91.98', 'hazebrouck@camara.net', '', NULL, 'PHOTOGRAPHE', 'null', 'active', '2025-09-17T18:16:53.872Z', '2025-09-17T18:16:53.872Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5f045645-6fb2-4bb9-a063-b98d2a7a716d', 'CARRELAGE DES FLANDRES', '', 'Rue de l''Epeule
59190 Hazebrouck
FR', '03 28 44 83 23', 'hazebrouck@carrelagedesflandres.fr', '', NULL, 'AGENCEMENT INTERIEUR', 'null', 'active', '2025-09-17T18:16:53.719Z', '2025-09-17T18:16:53.719Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('57b9a065-c0e8-473a-b611-a0f9b1e6e4e1', 'CMNE', '', '2 Place du Général de Gaulle
59190 Hazebrouck
FR', '0 820 35 21 04', 'benoit.senlecques@cmne.fr', '', NULL, 'BANQUE', 'null', 'active', '2025-09-17T18:16:53.755Z', '2025-09-17T18:16:53.755Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('de0b7c3c-3889-47a7-be0b-785eac01755a', 'COMM''EN FLANDRES', '', '', '07 86 45 02 39', 'commenflandres@gmail.com', '', NULL, 'COMMUNICATION NUMERIQUE', 'null', 'active', '2025-09-17T18:16:53.830Z', '2025-09-17T18:16:53.830Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5a66fa6f-cdd7-4dd2-9616-3ef863b4d963', 'CYBELE', '', '24 Rue de la Clef
Hazebrouck 59190
FR', '', 'institut-cybele@wanadoo.fr', '', NULL, 'INSTITUT DE BEAUTE', 'null', 'active', '2025-09-17T18:16:53.839Z', '2025-09-17T18:16:53.839Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('585e9a61-c16b-48c5-94d4-e0cebcef4acd', 'DAMIEN ALLOUCHERY', '', '19 Bd de l''Abbé Lemire
59190 Hazebrouck
FR ::: 19 Boulevard de l''Abbé Lemire
59190 Hazebrouck
FR', '03 28 48 61 52', 'damien.allouchery@wanadoo.fr', '', NULL, 'PHOTOGRAPHE', 'null', 'active', '2025-09-17T18:16:53.871Z', '2025-09-17T18:16:53.871Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c2df0a30-d3cb-4dd8-a399-d49b82642152', 'DARTY', '', 'Parc d''Activité de la Creule
59190 Hazebrouck
FR', '03 28 43 14 36', 'dirmag.hazebrouck@darty.fr', '', NULL, 'ELECTRO MENAGER', 'null', 'active', '2025-09-17T18:16:53.831Z', '2025-09-17T18:16:53.831Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e516d528-f159-468c-ae49-a66ef116b142', 'DEPOT CANAPE', '', '11 Av. Jean Marie Jacob
59190 Hazebrouck
FR ::: 11 Av. Jean Marie Jacob
59190 Hazebrouck
FR', '03 28 49 19 90', 'coordination@approstock.com', '', NULL, 'AMEUBLEMENT', 'null', 'active', '2025-09-17T18:16:53.734Z', '2025-09-17T18:16:53.734Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('77d0b62c-604e-4042-bad1-d161d4da8031', 'DESLOOVER', '', '14 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03 28 41 95 10', 'frank.hoet@wanadoo.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.884Z', '2025-09-17T18:16:53.884Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('dcc48530-ca95-4fad-a91a-76086556a577', 'DIABLO PIZZA', '', '3 Rue Louis Warein
59190 Hazebrouck
FR', '03 28 41 80 42', 'diablopizza@orange.fr', '', 'https://lh3.googleusercontent.com/contacts/AG6tpzEiEjmv_4LGz1-ICoDIEylXfLh65JNckp0RtPneXpZUtwqMEKyD', 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.904Z', '2025-09-17T18:16:53.904Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('4572c101-4e03-4be8-9e76-986ba6c977bf', 'DIDIER KAPITZA', '', '13 Rue Louis Warein
59190 Hazebrouck
FR', '', 'didier.kapitza998@orange.fr', '', NULL, 'PHOTOGRAPHE', 'null', 'active', '2025-09-17T18:16:53.874Z', '2025-09-17T18:16:53.874Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e734f5cc-3f3c-45ab-9785-321bec927270', 'ELDORADO-POUCHELLE', '', 'Centre Commercial CarrefourGalerie Marchande
59190 Hazebrouck
FR', '', 'eldorado.pouchelle@hotmail.fr', '', NULL, 'BIJOUTERIE', 'null', 'active', '2025-09-17T18:16:53.769Z', '2025-09-17T18:16:53.769Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5cbc1faa-737e-4527-bb79-ff7338447fde', 'ETAPE FLAMANDE', '', 'Rue de l''EpeuleCentre Commercial Leclerc
59190 Hazebrouck
FR', '03.28.41.63.72', 'brasserie.etape.flamande@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.901Z', '2025-09-17T18:16:53.901Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d71d0fd6-a47f-4adf-bea1-dfd10a2b8990', 'EURALYS RELAIS JARDIN', '', 'Rue de la Motte au Bois
Hazebrouck 59190
FR', '', 'bruno.lemaire@euralys.com', '', NULL, 'JARDINERIE', 'null', 'active', '2025-09-17T18:16:53.842Z', '2025-09-17T18:16:53.842Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('ecc03974-9eb1-4d8b-88f0-d801d14fe067', 'FIT BEN', '', '11 Rue Louis Warein
59190 Hazebrouck
FR', '', 'ben59190@hotmail.fr', '', NULL, 'SPORT', 'null', 'active', '2025-09-17T18:16:53.910Z', '2025-09-17T18:16:53.910Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('ac621c7a-4cdf-4174-a1a0-55b8886317d2', 'FRITERIE DU NOUVEAU MONDE', '', '9 Rue du Dr César Charles Samsoen
59190 Hazebrouck
FR', '06 83 76 72 83', 'sabrina.dezitter@sfr.fr', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.896Z', '2025-09-17T18:16:53.896Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c5bc2a5d-b69a-49d7-ba12-3875de48fc98', 'FRITERIE HAZEBROUCKOISE', '', 'Pl. du Général de Gaulle
59190 Hazebrouck
FR', '', 'geneau.patricia24@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.903Z', '2025-09-17T18:16:53.903Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('0d8ab52a-38ba-4913-96e7-bb164e3a4869', 'GENERALI / O&D', '', '8 Avenue de la Haute Loge
59190 Hazebrouck
FR', '', 'cdecourcelle@agence.generali.fr', '', NULL, 'ASSURANCES', 'null', 'active', '2025-09-17T18:16:53.742Z', '2025-09-17T18:16:53.742Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('96e80ea4-175f-4185-bacd-a9d359165770', 'GRACE DARBON', '', '28 Rue de l''Église
59190 Hazebrouck
FR', '03.28.41.83.58', 'grace.darbon@wanadoo.fr', '', NULL, 'AMEUBLEMENT', 'null', 'active', '2025-09-17T18:16:53.733Z', '2025-09-17T18:16:53.733Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b71ed151-f690-4087-897d-29cec80cf098', 'HAIRMES', '', '69 Place du Général de Gaulle
59190 Hazebrouck
FR', '03.28.41.99.09', 'juliedubrulle@yahoo.fr', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.823Z', '2025-09-17T18:16:53.823Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d8b9fa34-7ea3-48f9-bd65-f1ff3299d86c', 'HEDICOM', '', '59 Rue de Vieux Berquin
59190 Hazebrouck
FR', '03 28 44 26 83', 'contact@hedicom.fr', '', NULL, 'PUBLICITE', 'null', 'active', '2025-09-17T18:16:53.890Z', '2025-09-17T18:16:53.890Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e8c254d2-35af-4b97-b2a1-1a4ed4eb4165', 'IMMERSION VELO', '', '294 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 42 59 32', 'contact@immersion-velo.com', '', NULL, 'LOISIRS', 'null', 'active', '2025-09-17T18:16:53.849Z', '2025-09-17T18:16:53.849Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c30d46bd-cdef-490d-af49-2e027ce1e2f5', 'INTER-ASSURANCES', '', '100 Route de Borre
59190 Hazebrouck
FR', '03.28.41.95.62', 'Pierre.Bezeau@interassurances.eu', '', NULL, 'ASSURANCES', 'null', 'active', '2025-09-17T18:16:53.739Z', '2025-09-17T18:16:53.739Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('2c0c977c-ff8e-4e59-a3b0-d2632032ea66', 'ISORON ET COMPAGNIE', '', '2 Rue de la Gare
59190 Hazebrouck
FR', '03.28.48.05.05', 'contact@isoron.fr', '', NULL, 'REPROGRAPHIE', 'null', 'active', '2025-09-17T18:16:53.893Z', '2025-09-17T18:16:53.893Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('4654074d-3b89-4edd-8c7e-2b0ca35c6f03', 'JEF CHAUSSURES', '', '14 Place du Général de Gaulle
59190 Hazebrouck
FR', '03 28 41 95 53', 'gwoestelandt@jefchaussures.com', '', NULL, 'CHAUSSURES', 'null', 'active', '2025-09-17T18:16:53.810Z', '2025-09-17T18:16:53.810Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d505ea45-e194-45a5-a59f-52d99862f47d', 'JUST''INE', '', '6 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '', 'boutiquejustine@hotmail.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.887Z', '2025-09-17T18:16:53.887Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b223e6cc-44f3-449c-a232-7cd6aa7c07b3', 'KIABI (SAS KABHAZ)', '', '38 Rue du Milieu
59190 Hazebrouck
FR', '', 'christophe.besche@gmail.com', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.879Z', '2025-09-17T18:16:53.879Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('7783914b-a857-42d4-823b-8f8c7131eecd', 'L''AMI DU PAIN', '', '41 Place du Général de Gaulle
59190 Hazebrouck
FR', '03.28.40.79.29', 'l-amidupain-hazebrouck@orange.fr', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.786Z', '2025-09-17T18:16:53.786Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('cc70d965-b98c-4680-a544-1cccfbd4f2dc', 'L''ATELIER DE FLO', '', '51 Rue Louis Warein
59190 Hazebrouck
FR', '03 28 44 13 36', 'latelierdeflo3@orange.fr', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.792Z', '2025-09-17T18:16:53.792Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('94e3b54d-c12a-4892-8421-6e739b462d41', 'L''EPHEMERE', '', '20 Rue de la Clef
59190 Hazebrouck
FR', '03 28 40 74 48', 'contactlephemere@icloud.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.897Z', '2025-09-17T18:16:53.897Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e2b8d94e-6345-4a0c-9ac8-a449fe3da1b1', 'L''équipe', '', '45 Pl. du Général de Gaulle
59190 Hazebrouck
FR ::: 45 Pl. du Général de Gaulle
59190 Hazebrouck
FR', '', 'celinesauzeau@orange.fr', '', NULL, 'BAR', 'null', 'active', '2025-09-17T18:16:53.761Z', '2025-09-17T18:16:53.761Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e1e6cb07-fbe7-465a-8569-548f8df15342', 'La ferme d''Ancolie', '', '235 Chem. des Champs
59190 Hazebrouck
FR', '', 'lafermedancolie@gmail.com', '', 'https://lh3.googleusercontent.com/contacts/AG6tpzHqfQb65Hn72hqev4ph0p2TV49Fn-0qgAtzKA1AMTDc8YoHfQju', 'ALIMENTATION', 'null', 'active', '2025-09-17T18:16:53.728Z', '2025-09-17T18:16:53.728Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('7f9bdd48-b5d8-444b-8e4b-8d154046b90a', 'LA LUNETTERIE - SOPTIK', '', '13 Rue de l''Église
59190 Hazebrouck
FR', '03.28.41.79.79', 'lalunetterie@orange.fr', '', NULL, 'OPTICIEN', 'null', 'active', '2025-09-17T18:16:53.860Z', '2025-09-17T18:16:53.860Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('260e52e7-85b5-4f92-9005-cfcbfe38524a', 'LA MAIN A LA PATE', '', '60 Rue de la Clef
59190 Hazebrouck
FR', '', 'lucie.declerck1@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.894Z', '2025-09-17T18:16:53.894Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('a665e66a-1960-4086-9aa3-67d7f39758eb', 'LA PRIVEE', '', '34 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '0328443514', 'lingerielaprivee@orange.fr', '', NULL, 'LINGERIE', 'null', 'active', '2025-09-17T18:16:53.845Z', '2025-09-17T18:16:53.845Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e01b8572-713f-4283-a486-ba49f539d680', 'LA TAVERNE', '', '61 Place du Général de Gaulle
59190 Hazebrouck
FR', '03 28 41 63 09', 'latavernehazebrouck@gmail.com', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.907Z', '2025-09-17T18:16:53.907Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b0fa14da-e158-49ac-bdc3-dd86e9629229', 'La Terrasse des Spas', '', '60 Bis Rue Notre Dame
59190 Hazebrouck
FR', '09 78 80 26 82', 'arnault.leserre@gmail.com', '', NULL, 'BAR', 'null', 'active', '2025-09-17T18:16:53.759Z', '2025-09-17T18:16:53.759Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c8c613b3-be21-41c6-ba70-a5b4fe1a68bd', 'La Végé Nomade', '', '', '', 'contact@lavegenomade.fr', '', NULL, 'ALIMENTATION', 'null', 'active', '2025-09-17T18:16:53.724Z', '2025-09-17T18:16:53.724Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('55b3bab9-a579-44bd-bdef-101515674a60', 'LA VITRINE DE FIO', '', '1 Rue Léon Gambetta
59190 Hazebrouck
FR', '', 'fiorella.decroocq@sfr.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.881Z', '2025-09-17T18:16:53.881Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('8264a259-626d-438b-971c-93ca92b374a4', 'LE CHAIS', '', '31 Pl. du Général de Gaulle
59190 Hazebrouck
FR', '03 28 49 05 40', 'lechais.hazebrouck@gmail.com', '', NULL, 'CAVISTE', 'null', 'active', '2025-09-17T18:16:53.801Z', '2025-09-17T18:16:53.801Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5daf4cfe-366a-41e4-9305-97514b108292', 'Le Comptoir Kdo', '', '19 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03 28 50 07 67', 'lecomptoirkdo@gmail.com', '', NULL, 'BOUTIQUE CADEAUX', 'null', 'active', '2025-09-17T18:16:53.794Z', '2025-09-17T18:16:53.794Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b6de27eb-c16a-4481-bedb-9868a182cc4a', 'LE MARAIS DU LIVRE', '', '15 rue de l''Église
59190 Hazebrouck
FR', '03 28 41 08 20', 'librairie@maraisdulivre.com', 'www.maraisdulivre.com', NULL, 'LIBRAIRIE', 'null', 'active', '2025-09-17T18:16:53.844Z', '2025-09-17T18:16:53.844Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('2b25fa65-8099-4d91-9976-9ed6cfbf04ed', 'LE REPAIRE DU CORBEAU', '', '8 Rue de la Clef
59190 Hazebrouck
FR', '', 'contact@lerepaireducorbeau.com', '', NULL, 'ESOTERISME', 'null', 'active', '2025-09-17T18:16:53.833Z', '2025-09-17T18:16:53.833Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('392e6b91-6336-47c5-ac1a-56f4d0e146b5', 'LE VIOLON D''OR', '', '26 Rue de Thérouanne
Hazebrouck 59190
FR ::: 26 Rue de Thérouanne
59190 Hazebrouck
FR', '', 'violondor@orange.fr', '', NULL, 'BIJOUTERIE', 'null', 'active', '2025-09-17T18:16:53.770Z', '2025-09-17T18:16:53.770Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('ea6c1e35-1b3a-4eb8-97a9-e8e6a81ee1e4', 'LENER CORDIER', '', '41 Rue de Merville
59190 Hazebrouck
FR', '03.28.43.41.04', 'sbilliau@lenercordier.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.888Z', '2025-09-17T18:16:53.888Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('32afdf1e-acdf-4dc5-8923-77f37021ef21', 'LEONIDAS CARREFOUR', '', '300 Rue Notre DameCentre Commercial Carrefour
59190 Hazebrouck
FR', '', 'e.oye@hotmail.fr', '', NULL, 'CHOCOLATIER', 'null', 'active', '2025-09-17T18:16:53.816Z', '2025-09-17T18:16:53.816Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('e69aa395-914f-4cc0-ae0b-b8a3b8665976', 'LEONIDAS CENTRE VILLE', '', '47 Pl. du Général de Gaulle
59190 Hazebrouck
FR', '03 28 40 41 50', 'delice.chocolat@live.fr', '', NULL, 'CHOCOLATIER', 'null', 'active', '2025-09-17T18:16:53.814Z', '2025-09-17T18:16:53.814Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b5e07fb1-9c95-4176-a0b5-8fbf871e7a9c', 'LES HALLES DU FRUITIER', '', '15 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03.28.41.57.12', 'aurelie.avez80@gmail.com', '', NULL, 'ALIMENTATION', 'null', 'active', '2025-09-17T18:16:53.726Z', '2025-09-17T18:16:53.726Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5d4b873e-93d8-4f31-a1b7-cb8d21b30e04', 'LINK ESTAMINET URBAIN', '4238437007', '8 Place du Général de Gaulle
59190 Hazebrouck
FR', '', 'philippe.duhamel9@orange.fr', '', NULL, 'BAR', 'null', 'active', '2025-09-17T18:16:53.762Z', '2025-09-17T18:16:53.762Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('461fe78c-4aa9-41c2-b8f7-0c73337f0a1f', 'MAISON CHOMBART', '', '43 Rue de l''Église
59190 Hazebrouck
FR', '03 28 41 81 92', 'francois.chombart@orange.fr', '', NULL, 'BOUCHERIE', 'null', 'active', '2025-09-17T18:16:53.777Z', '2025-09-17T18:16:53.777Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('a8e8bf10-2139-4595-ab7c-ce6df61d3abd', 'MAISON DUPISSON', '', '21 Rue de l''Église
59190 Hazebrouck
FR', '03.28.41.82.72', 'maisondupisson@gmail.com', '', NULL, 'LINGERIE', 'null', 'active', '2025-09-17T18:16:53.846Z', '2025-09-17T18:16:53.846Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b5f9ad2b-2843-4762-b521-13c13c89e9ba', 'MAISON OUTTERYCK', '', '34 Rue Notre Dame
59190 Hazebrouck
FR', '', 'maison-outteryck@hotmail.com', '', NULL, 'BOULANGERIE', 'null', 'active', '2025-09-17T18:16:53.785Z', '2025-09-17T18:16:53.785Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('2bd8a2dd-10d2-476a-bcdf-444d3feadfa3', 'MAISON VAN INGHELANDT', '', '1 Rue du Dr César Charles Samsoen
59190 Hazebrouck
FR', '', 'pvaninghelandt@gmail.com', '', NULL, 'BOUCHERIE', 'null', 'active', '2025-09-17T18:16:53.778Z', '2025-09-17T18:16:53.778Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('9ecbe8cd-32b9-4615-bc76-bb5833e264f5', 'MC DONALD''S', '', 'Rue Notre DameCentre Commercial La Creule
59190 Hazebrouck
FR', '', 'a.flahaut@duosas.fr', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.906Z', '2025-09-17T18:16:53.906Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('1a47e93f-7b63-4ed2-b597-96bee8c2689f', 'MEILLEURTAUX..COM', '', '10 Avenue de la Haute Loge
59190 Hazebrouck
FR', '', 'lolivier@meilleurtaux.com', '', NULL, 'BANQUE', 'null', 'active', '2025-09-17T18:16:53.757Z', '2025-09-17T18:16:53.757Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('f2d20ee1-0b0a-406f-b9f6-3a573bf9fea2', 'MEUBLES CAULIER', '', '61 Rue de Merville
59190 Hazebrouck
FR', '03 28 41 82 24', 'magasin@meublescaulier.fr', '', NULL, 'AMEUBLEMENT', 'null', 'active', '2025-09-17T18:16:53.731Z', '2025-09-17T18:16:53.731Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('46383179-2fc9-4bb8-b804-3462b703aa22', 'MMA ASSURANCES', '', '2 Rue de Queux Saint-Hilaire
59190 Hazebrouck
FR', '03.28.41.97.72', 'patrick.boorteel@mma.fr', '', NULL, 'ASSURANCES', 'null', 'active', '2025-09-17T18:16:53.738Z', '2025-09-17T18:16:53.738Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('ce28300c-2717-40a4-9bcf-09bfd2115d4e', 'MON COIFFEUR EXCLUSIF', '', 'P.A. de la Creule
59190 Hazebrouck
FR', '03 74 19 02 00', 'contact@salon-lozah.fr', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.821Z', '2025-09-17T18:16:53.821Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('347a89c0-e56e-44d0-bf39-a8e394b5e80a', 'OPTIMISATION PATRIMOINE', '', '31 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 48 40 36', 'contact@optimisation-patrimoine.fr', '', NULL, 'PATRIMOINE', 'null', 'active', '2025-09-17T18:16:53.862Z', '2025-09-17T18:16:53.862Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('0da36731-f374-4705-be63-864b96856f0b', 'OPTIQUE DEPELCHIN', '', '19 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 48 72 39', 'optiquedepelchin@orange.fr', '', NULL, 'OPTICIEN', 'null', 'active', '2025-09-17T18:16:53.856Z', '2025-09-17T18:16:53.856Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b1a5d2a6-a6c3-4dfa-b28c-63c777f6482f', 'Oscar et Camille', '', 'Morbecque
FR ::: Morbecque
FR', '', 'oscaretcamille@gmail.com', '', NULL, 'BIJOUTERIE', 'null', 'active', '2025-09-17T18:16:53.767Z', '2025-09-17T18:16:53.767Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('dca4ffdf-e235-4730-9285-9b489238aa03', 'OZONE (SARL STYLE)', '', '26 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03.28.41.03.56', 'ozone.elo@gmail.com', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.878Z', '2025-09-17T18:16:53.878Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('803e40a8-a122-4458-8e83-b41296390e34', 'PETIT AIME', '', '35 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '', 'claire.petitaime@gmail.com', 'https://www.petitaime.fr', 'https://lh3.googleusercontent.com/contacts/AG6tpzGpraLIeQWr5ZmXnMfTIQWyvOjm34IcQN8qXTX1k1YlkxCWv9fT', 'PUERICULTURE', 'null', 'active', '2025-09-17T18:16:53.891Z', '2025-09-17T18:16:53.891Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('f5a379d4-9b6e-4ca0-bcf2-bb1ae5388b97', 'Petits-fils - ZELEO', '', '232 Rue de Vieux Berquin
59190
59190 Hazebrouck
FR', '', 'claire.lehouck@petits-fils.com', '', NULL, 'AIDE A LA PERSONNE', 'null', 'active', '2025-09-17T18:16:53.722Z', '2025-09-17T18:16:53.722Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('21f6bf37-55ca-4345-b272-28dff4f35c2f', 'PHARMACIE  SAINT FIRMIN', '', '11 Rue Saint-Firmin
59190 Morbecque
FR', '03.28.40.78.00', 'pharmaciesaintfirmin@gmail.com', '', NULL, 'PHARMACIE', 'null', 'active', '2025-09-17T18:16:53.870Z', '2025-09-17T18:16:53.870Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('7d507666-5ad3-4200-be3f-5fc64fb0963a', 'PHARMACIE DE LA GARE', '', '39 Rue Nationale
59190 Hazebrouck
FR', '03.28.41.85.92', 'pharmaciecarette@gmail.com', '', NULL, 'PHARMACIE', 'null', 'active', '2025-09-17T18:16:53.864Z', '2025-09-17T18:16:53.864Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('9cf8166d-2bf0-489d-a938-08a378e6f8ca', 'PHARMACIE DE LA GRAND PLACE', '', '54 Place du Général de Gaulle
59190 Hazebrouck
FR', '03 28 41 81 76', 'grand-place.pharmacie@wanadoo.fr', '', NULL, 'PHARMACIE', 'null', 'active', '2025-09-17T18:16:53.868Z', '2025-09-17T18:16:53.868Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('12039aab-d028-48b2-96d5-cd7e45a3648c', 'PHARMACIE NOTRE DAME', '', '17 Rue Notre Dame
59190 Hazebrouck
FR', '03 28 41 83 89', 'pharmacienotredame59@gmail.com', '', NULL, 'PHARMACIE', 'null', 'active', '2025-09-17T18:16:53.865Z', '2025-09-17T18:16:53.865Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('d821eb5c-97a0-41a7-9683-af246deb5ea2', 'PHARMACIE TABARY', '', '10 Boulevard de l''Abbé Lemire
59190 Hazebrouck
FR', '03 28 41 92 07', 'pharmacie.tabary@gmail.com', '', NULL, 'PHARMACIE', 'null', 'active', '2025-09-17T18:16:53.867Z', '2025-09-17T18:16:53.867Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('27ab123e-36bd-4eff-b75a-57f8d64f6d3f', 'PIZZA CITY', '', '29 Rue Nationale
59190 Hazebrouck
FR', '03.28.50.25.02', 'pizzacityhazebrouck@orange.fr', '', NULL, 'RESTAURATION', 'null', 'active', '2025-09-17T18:16:53.909Z', '2025-09-17T18:16:53.909Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('77d4ccbd-6471-4c6a-a61b-5da634bf5ddb', 'PLAISIR FRAICHEUR', '', '276 Rue Notre Dame
59190 Hazebrouck
FR', '+33328400451', 'sophie.debaere@orange.fr', '', NULL, 'ALIMENTATION', 'null', 'active', '2025-09-17T18:16:53.729Z', '2025-09-17T18:16:53.729Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('0ef5e9d0-56b5-4f0c-86ce-306eb824cf83', 'PLEIN GAZZZ', '', '103 Rue d''Aire
59190 Hazebrouck
FR', '09 53 26 75 37', 'pleingazzz59@hotmail.fr', '', NULL, 'MOTOS', 'null', 'active', '2025-09-17T18:16:53.853Z', '2025-09-17T18:16:53.853Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('9ec7d67d-eb06-47ad-b330-e8de2b51af7f', 'POISSONNERIE GONTRAN', '', '9 Rue du Dr César Charles Samsoen
59190 Hazebrouck
FR', '03.28.48.54.12', 'poissonneriegontran@gmail.com', '', NULL, 'POISSONNERIE', 'null', 'active', '2025-09-17T18:16:53.875Z', '2025-09-17T18:16:53.875Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('f86918eb-8e43-4ec3-9d34-ed9bf01f8658', 'RAS INTERIM', '', '9 Rue Louis Warein
Hazebrouck 59190
FR', '', 'hazebrouck@ras-interim.fr', '', NULL, 'INTERIM', 'null', 'active', '2025-09-17T18:16:53.840Z', '2025-09-17T18:16:53.840Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('fc1a64d2-9913-4927-9870-40b3e1e67491', 'RENAULT GODEL ANDRIES', '', '165 Rue de Merville
59190 Hazebrouck
FR', '03 28 41 03 54', 'jf.andries@orange.fr', '', NULL, 'GARAGE', 'null', 'active', '2025-09-17T18:16:53.838Z', '2025-09-17T18:16:53.838Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5bf55a4d-0d07-499b-aa69-ee30fd661548', 'RESPECT NATUREL', '', '05 Rue du Rivage
59190 Hazebrouck
FR', '03 28 50 48 36', 'respectnaturel59@gmail.com', '', NULL, 'BIO', 'null', 'active', '2025-09-17T18:16:53.772Z', '2025-09-17T18:16:53.772Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('8a653aca-67dc-4f09-97f8-cc81b41acded', 'REVERIE BLEUE', '', '48 Place du Général de Gaulle
59190 Hazebrouck
FR', '03.28.41.09.15', 'reverie.bleue@orange.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.885Z', '2025-09-17T18:16:53.885Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('da97f50a-9184-462c-806d-34f2c7860201', 'SALON BRUNO', '', '44 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03.28.41.68.45', 'salon-bruno@orange.fr', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.828Z', '2025-09-17T18:16:53.828Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('6bbd1b62-cbda-4ea6-902e-392e90c72d75', 'SALON BULLE D''R', '', 'Rue Notre Dame Centre Commercial Carrefour
59190 Hazebrouck
FR', '03 28 41 74 11', 'audivine86@gmail.com', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.818Z', '2025-09-17T18:16:53.818Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('b025a3ff-1584-4fa9-b8d3-55f946f13118', 'SALON PAUL LOUIS D', '', '38 Place du Général de Gaulle
59190 Hazebrouck
FR', '', 'pl.devulder@me.com', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.826Z', '2025-09-17T18:16:53.826Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('7f4adb28-52ac-41ab-903f-58436feb0a08', 'SCP BLONDE COURDENT NOTAIRES', '', '67 Pl. du Général de Gaulle
59190 Hazebrouck
FR', '03 28 42 92 00', 'blonde-courdent@notaires.fr', '', NULL, 'NOTAIRE', 'null', 'active', '2025-09-17T18:16:53.855Z', '2025-09-17T18:16:53.855Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('c356ce85-af75-4fc8-9ffd-c93b0fe2f819', 'SELECTOUR - INGLARD VOYAGES', '', '8 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03 28 41 51 00', 'inglard-hazebrouck@selectour.com', '', NULL, 'VOYAGES', 'null', 'active', '2025-09-17T18:16:53.912Z', '2025-09-17T18:16:53.912Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('190afcf0-0edf-464b-84f1-3b0e9096ca8b', 'SUP HAIR BELLE', '', '3 Rue de la Bourse
59190 Hazebrouck
FR', '03 28 48 49 36', 'suphairbelle59@gmail.com', '', NULL, 'COIFFURE', 'null', 'active', '2025-09-17T18:16:53.825Z', '2025-09-17T18:16:53.825Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('528e6dcd-123d-469c-a92b-1c602998dace', 'SVELTEO CLINIC MINCEUR', '', '26 Rue Nationale
59190 Hazebrouck
FR', '03 65 67 25 17', 'hazebrouck@svelteo.fr', '', NULL, 'BIEN ETRE', 'null', 'active', '2025-09-17T18:16:53.765Z', '2025-09-17T18:16:53.765Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('5788e909-c6e3-477e-8067-b02c7b150fc2', 'UNIK CREATION', '', '232 Rue de Vieux Berquin
59190 Hazebrouck
FR', '03 65 67 28 64', 'sophie.pascal@unik-creation.fr', '', NULL, 'AGENCEMENT INTERIEUR', 'null', 'active', '2025-09-17T18:16:53.709Z', '2025-09-17T18:16:53.709Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('9d9e5cd5-a263-4ef3-9a7d-a3c0ae8848a8', 'VIB''S (Cache cache Bonobo Bréal)', '', '2 Rue de l''Epeule
59190 Hazebrouck
FR', '03 28 49 93 12', 'B381@shop.vibs.com', '', 'https://lh3.googleusercontent.com/contacts/AG6tpzEXEtpPCjDPZHTx9cnZDidYYlTNNyhd0ZbTxop2QJnmCkz-2quN', 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.882Z', '2025-09-17T18:16:53.882Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('01caac62-daa6-4d58-8923-897e6493a70c', 'Vrais Garçons 526', '', '32 Rue du Maréchal Leclerc
59190 Hazebrouck
FR', '03 28 40 98 03', 'half-red@orange.fr', '', NULL, 'PRET A PORTER', 'null', 'active', '2025-09-17T18:16:53.877Z', '2025-09-17T18:16:53.877Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('334b3b2b-4856-4e3d-8007-0c5b43310dc3', 'WELDOM', '', 'Rue de l''Epeule
59190 Hazebrouck
FR', '03 62 81 27 36', 'marie-laure.berardi@weldom.fr', '', NULL, 'BRICOLAGE', 'null', 'active', '2025-09-17T18:16:53.798Z', '2025-09-17T18:16:53.798Z');
INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) VALUES ('ed57dec4-d89a-4328-865e-e5d4fd83e5ae', 'WESTELYNCK LITERIE', '', '', '03 28 48 04 19', 'contact@lwest.fr', '', NULL, 'LITIER', 'null', 'active', '2025-09-17T18:16:53.848Z', '2025-09-17T18:16:53.848Z');

-- PAGES
INSERT INTO pages (id, title, slug, content, description, is_published, image_url, seo_title, seo_description, seo_keywords, created_at, updated_at) VALUES ('c52beafd-971e-41ce-aade-52ab00478660', 'Politique de Confidentialité', 'politique-confidentialite', '
      <h1>Politique de Confidentialité</h1>
      
      <h2>1. Collecte des informations</h2>
      <p>Nous collectons des informations lorsque vous vous inscrivez sur notre site, vous connectez à votre compte, effectuez un achat, participez à un concours, et/ou lorsque vous vous déconnectez.</p>
      
      <h2>2. Utilisation des informations</h2>
      <p>Toutes les informations que nous recueillons auprès de vous peuvent être utilisées pour :</p>
      <ul>
        <li>Personnaliser votre expérience et répondre à vos besoins individuels</li>
        <li>Fournir un contenu publicitaire personnalisé</li>
        <li>Améliorer notre site web</li>
        <li>Améliorer le service client et vos besoins de prise en charge</li>
        <li>Vous contacter par e-mail</li>
        <li>Administrer un concours, une promotion, ou une enquête</li>
      </ul>
      
      <h2>3. Confidentialité du commerce en ligne</h2>
      <p>Nous sommes les seuls propriétaires des informations recueillies sur ce site. Vos informations personnelles ne seront pas vendues, échangées, transférées, ou données à une autre société pour n''importe quelle raison, sans votre consentement, en dehors de ce qui est nécessaire pour répondre à une demande et/ou une transaction.</p>
      
      <h2>4. Divulgation à des tiers</h2>
      <p>Nous ne vendons, n''échangeons et ne transférons pas vos informations personnelles identifiables à des tiers. Cela ne comprend pas les tierce parties de confiance qui nous aident à exploiter notre site web ou à mener nos affaires, tant que ces parties conviennent de garder ces informations confidentielles.</p>
      
      <h2>5. Protection des informations</h2>
      <p>Nous mettons en œuvre une variété de mesures de sécurité pour préserver la sécurité de vos informations personnelles. Nous utilisons un cryptage à la pointe de la technologie pour protéger les informations sensibles transmises en ligne.</p>
      
      <h2>6. Cookies</h2>
      <p>Nous utilisons des cookies pour améliorer votre expérience, recueillir des informations statistiques générales et techniques. Vous pouvez choisir de désactiver les cookies dans les paramètres de votre navigateur.</p>
      
      <h2>7. Consentement</h2>
      <p>En utilisant notre site, vous consentez à notre politique de confidentialité.</p>
      
      <h2>8. Contact</h2>
      <p>Si vous avez des questions concernant cette politique de confidentialité, vous pouvez nous contacter à : contact@ucah.fr</p>
    ', 'Politique de confidentialité du site UCAH - Protection de vos données personnelles', true, NULL, '', '', '', '2025-09-17T18:20:59.849Z', '2025-09-17T18:41:12.979Z');
INSERT INTO pages (id, title, slug, content, description, is_published, image_url, seo_title, seo_description, seo_keywords, created_at, updated_at) VALUES ('2beb408a-fd46-4209-8da9-ef8fd441a70e', 'Mentions Légales', 'mentions-legales', '
      <h1>Mentions Légales</h1>
      
      <h2>1. Informations légales</h2>
      <p><strong>Dénomination sociale :</strong> Union Commerciale et Artisanale d''Hazebrouck (UCAH)</p>
      <p><strong>Adresse du siège social :</strong> Place du Général de Gaulle, 59190 Hazebrouck, France</p>
      <p><strong>Téléphone :</strong> 03 28 41 41 41</p>
      <p><strong>Email :</strong> contact@ucah.fr</p>
      <p><strong>Forme juridique :</strong> Association loi 1901</p>
      
      <h2>2. Directeur de la publication</h2>
      <p>Le directeur de la publication est le Président de l''UCAH.</p>
      
      <h2>3. Hébergement du site</h2>
      <p><strong>Hébergeur :</strong> Auto-hébergé</p>
      <p><strong>Adresse :</strong> Place du Général de Gaulle, 59190 Hazebrouck, France</p>
      
      <h2>4. Propriété intellectuelle</h2>
      <p>L''ensemble de ce site relève de la législation française et internationale sur le droit d''auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.</p>
      
      <h2>5. Limitation de responsabilité</h2>
      <p>Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à différentes périodes de l''année, mais peut toutefois contenir des inexactitudes ou des omissions.</p>
      
      <h2>6. Liens hypertextes</h2>
      <p>Les sites internet de tiers mis en lien depuis ce site n''engagent en rien la responsabilité de l''UCAH quant à leur contenu.</p>
      
      <h2>7. Contact</h2>
      <p>Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter à l''adresse : contact@ucah.fr</p>
    ', 'Mentions légales du site UCAH - Union Commerciale et Artisanale d''Hazebrouck', true, NULL, '', '', '', '2025-09-17T18:20:59.824Z', '2025-09-17T18:20:59.824Z');
INSERT INTO pages (id, title, slug, content, description, is_published, image_url, seo_title, seo_description, seo_keywords, created_at, updated_at) VALUES ('4dcd1888-6ef0-49e2-b5b7-79b1103439de', 'Page test', 'page-test', 'Voici le contenu test', 'ceci est une page de test', true, '/uploads/pages/page_1758132555866.webp', '', '', '', '2025-09-17T18:09:25.168Z', '2025-09-17T18:09:25.168Z');

-- HOMEPAGE SECTIONS
INSERT INTO homepage_sections (id, section_key, section_name, section_order, is_active, content, created_at, updated_at) VALUES ('9aa29613-24d3-4a91-9ed6-aa8d6e152351', 'hero', 'Section Hero', 1, true, '{"title":"Bienvenue chez l''UCAH ","ctaLink":"/commercants","ctaText":"Découvrir nos commerçants ","imageUrl":"/uploads/pages/page_1758129186274.jpg","subtitle":"Union Commerciale et Artisanale de la ville d''Hazebrouck ","description":"Rejoignez notre communauté de commerçants et artisans locaux ","secondaryCtaLink":"/contact","secondaryCtaText":"Contactez-nous !"}', '2025-09-16T21:30:19.169Z', '2025-09-17T17:28:12.272Z');
INSERT INTO homepage_sections (id, section_key, section_name, section_order, is_active, content, created_at, updated_at) VALUES ('15e1ee70-4e20-4226-adf4-6276af524166', 'features', 'Section Valeurs', 2, true, '{"items":[{"icon":"Building2","title":"Commerce Local","description":"Soutenir les commerçants de notre région"},{"icon":"👥","title":"Communauté","description":"Créer des liens forts entre nos membres"},{"icon":"🚀","title":"Solidarité","description":"S''entraider et grandir ensemble"}],"title":"Nos Valeurs","imageUrl":"","subtitle":"Commerce Local & Communauté Unie","description":"Nous croyons en la force du commerce local et de la solidarité entre commerçants"}', '2025-09-16T21:30:19.169Z', '2025-09-17T17:58:39.638Z');
INSERT INTO homepage_sections (id, section_key, section_name, section_order, is_active, content, created_at, updated_at) VALUES ('6dca0ddf-3984-4908-949d-f253c09b8c78', 'cta', 'Section CTA', 3, true, '{"title":"Rejoignez l''Aventure !","ctaLink":"/contact","ctaText":"Prenez contact !","imageUrl":"","subtitle":"Rejoignez l''UCAH et intégrez un réseau riche de savoir-faire ! ","description":"Devenez membre de notre union et bénéficiez de nombreux avantages.","primary_button":{"url":"/contact","text":"Prenez contact !"},"secondaryCtaLink":"/about","secondaryCtaText":"En savoir plus"}', '2025-09-16T21:30:19.169Z', '2025-09-17T17:29:10.079Z');
INSERT INTO homepage_sections (id, section_key, section_name, section_order, is_active, content, created_at, updated_at) VALUES ('b27ff391-a952-4940-98c7-af056394d161', 'merchants', 'Section Commerçants', 4, true, '{"limit":15,"title":"Nos Commerçants à la Une","subtitle":"Découvrez une sélection de nos commerçants partenaires qui font la richesse d''Hazebrouck","description":"Explorez notre réseau de commerçants et artisans locaux","viewAllButtonUrl":"/commercants","showViewAllButton":true,"viewAllButtonText":"Voir tous nos commerçants !"}', '2025-09-17T17:38:30.519Z', '2025-09-17T17:48:00.263Z');

-- SITE CONFIG
INSERT INTO site_config (key, value) VALUES ('contact_address', 'Place du Général de Gaulle
59190 Hazebrouck
France') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_description', 'Nous sommes là pour vous aider. N''hésitez pas à nous contacter pour toute question ou demande d''information.') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_email', 'contact@ucah.fr') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_hours_monday_friday', '9h00 - 17h00') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_hours_saturday', '9h00 - 12h00') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_hours_sunday', 'Fermét') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('contact_phone', '03 01 02 03 04 ') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_address', ' 59190 Hazebrouck, France') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_company', 'Union Commerciale et Artisanale d''Hazebrouck') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_copyright', '© 2024 UCAH. Tous droits réservés.') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_description', 'Découvrez les commerçants locaux d''Hazebrouck et soutenez l''économie locale. ') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_email', 'contact@ucah.fr') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_links', '[{"href": "/mentions-legales", "name": "Mentions légales"}, {"href": "/politique-confidentialite", "name": "Politique de confidentialité"}]') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_logo_url', '"/logo-uca-hazebrouck.jpg"') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_navigation', '[{"href":"/","name":"Accueil"},{"href":"/commercants","name":"Nos Commerçants"}]') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_phone', '01 02 03 04 05') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('footer_title', '"UCA Hazebrouck"') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('header_color', '#059669') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('header_logo_url', '"/logo-uca-hazebrouck.jpg"') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('header_navigation', '[{"id":"home","href":"/","name":"Accueil","type":"internal","order":1},{"id":"commercants","href":"/commercants","name":"Nos Commerçants","type":"internal","order":2}]') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('header_subtitle', '"Union Commerçants & Artisans Hazebrouck"') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('header_title', '"UCAH "') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('logo_url', '/uploads/pages/page_1758120135060.jpg') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('meta_description', 'Découvrez les commerçants et services d''Hazebrouck avec l''Union Commerciale.') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('meta_keywords', 'Hazebrouck, commerce, artisans, UCAH') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('meta_title', 'UCAH - Union Commerciale et Artisanale d''Hazebrouck') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_1_text', 'Accueil') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_1_url', '/') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_2_text', 'Nos Commerçants') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_2_url', '/commercants') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_3_text', 'Contact') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_3_url', '/contact') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_4_text', '') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_4_url', '') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_5_text', '') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('nav_link_5_url', '') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('site_description', 'Union Commerciale et Artisanale d''Hazebrouck') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('site_name', 'Hazebrouck Commerce') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('social_facebook', 'https://facebook.fr') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
INSERT INTO site_config (key, value) VALUES ('social_links', '[{"url": "https://facebook.com/uca-hazebrouck", "platform": "facebook"}, {"url": "https://instagram.com/uca-hazebrouck", "platform": "instagram"}]') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- Réactiver les contraintes
SET session_replication_role = DEFAULT;
