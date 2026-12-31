export interface PoiItem {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  desc: string;
  images: string[];
}

export interface NewspaperIssue {
  num: number;
  title: string;
  period?: string;
  year?: string;
  driveId: string;
}

export interface VideoItem {
  title: string;
  youtubeId: string;
  url: string;
  desc: string;
}

export interface OralTestimony {
  id: string;
  title: string;
  narrator: string;
  origin: string;
  researcher: string;
  archiveCode: string;
  duration: string;
  summary: string;
  audioUrl: string;
  youtubeId: string;
  istorimaUrl: string;
  archiveUrl: string;
  spotifyUrl?: string;
}

export interface HistorySection {
  id: string;
  heading: string;
  headingEn: string;
  text: string;
  image?: string;
  caption?: string;
}

export interface BoardMember {
  role: string;
  roleEn: string;
  name: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  url: string;
  image: string;
  summary: string;
  contentHtml?: string;
  drivePdfIds?: string[];
}

export interface AnnualEvent {
  id: string;
  title: string;
  titleEn: string;
  season: string;
  seasonEn: string;
  monthLabel: string;
  location: string;
  desc: string;
  descEn: string;
  icsMonth: number;
  icsDay: number;
}

export const VILLAGE_CENTER = { lat: 38.639947, lng: 22.099143 };
export const BLOG_URL = 'https://enosidafnou.blogspot.com';
export const NEWSPAPER_FOLDER_URL = 'https://drive.google.com/drive/folders/1-o8xzP_xg6NEMTdteTk0rg9-4N3BLvYH';
export const NEWSPAPER_ARCHIVE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby4lcGmgAr1v9lmcQgL44G5I9JgjwPynAMUwq7_33lXU__tz-napRfQLyFRmGOWxLQ/exec';
export const PHOTO_ARCHIVE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzXswX6GMlxnhrV0eiFNB_3DMQJhO01qMlfPx4fO-90wnoQ0Kxr4dzAH_Mw-vmOzTMbPw/exec';
export const CONTACT_FORM_ACTION = 'https://formsubmit.co/enosidafnou@gmail.com';
export const MAILCHIMP_ACTION = 'https://blogspot.us5.list-manage.com/subscribe/post?u=a053a0d2010667909c1564385&id=5609df0ff2&f_id=00f6bdedf0';
export const HERO_COVER_IMAGE = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieXogkKHCsj6uzsXGeOWt-mOmXa5eO9DyYPAUYhBTOgDuBrJVOyQjBhHGRU0TJD9BmXlD-bVCd3IkzwjUYEvwMYr5qftNpXo05BGwqKx8c2wjOgMnjr0Sw81eGWYvxB_Dsufl6B6fJLx9kNLAISXThH1L_xzBHArsbbKZhhyphenhyphenh_EpRSlYqf19ZsgFYz_6o/s1200/20200605_101855.jpg';

export const CATEGORY_META: Record<string, { icon: string; color: string; labelEn: string }> = {
  'Ναοί': { icon: '⛪', color: '#C8A45C', labelEn: 'Churches & Chapels' },
  'Ναοί & Εξωκλήσια': { icon: '⛪', color: '#C8A45C', labelEn: 'Chapels & Ruins' },
  'Βρύσες': { icon: '💧', color: '#3E8EDE', labelEn: 'Stone Springs' },
  'Ιστορικά κτίρια': { icon: '🏛️', color: '#B56B45', labelEn: 'Historic Buildings' },
  'Παραδοσιακά κτίσματα': { icon: '🪨', color: '#8F6A4A', labelEn: 'Traditional Structures' },
  'Μνημεία': { icon: '🕊️', color: '#9C4A4A', labelEn: 'Monuments' },
  'Φυσικά τοπόσημα': { icon: '⛰️', color: '#3D7A5A', labelEn: 'Natural Landmarks' },
  'Τοπόσημα': { icon: '🌲', color: '#4B8B66', labelEn: 'Landmarks' },
  'Χωριό & σημεία αναφοράς': { icon: '🏡', color: '#D49A42', labelEn: 'Village Squares' },
};

export const MAP_POIS: PoiItem[] = [
  {
    id: 'agios-nikolaos',
    name: 'Άγιος Νικόλαος',
    category: 'Ναοί',
    lat: 38.6400306,
    lng: 22.0993273,
    desc: 'Στην κεντρική πλατεία του Δάφνου βρίσκεται ο Ιερός Ναός Αγίου Νικολάου, ο κεντρικός ενοριακός ναός του χωριού. Χτίστηκε το 1760 και αποτελεί τρίκλιτη βασιλική με τρούλο. Έχει χαρακτηριστεί διατηρητέο μεταβυζαντινό μνημείο. Η νεότερη ανακατασκευή του αναφέρεται το 1993.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyh3rYe1cSP3qgmK6qMeh4NcM_lcQq1hRV_jKaghf0TMcMP477wMYl03NYXtLxtr2vmpDkj0ZRqnk4YGTmTbyt_vtUoJzhWGtwV7cCgHIdHPjh_yXILyjRW6Hjt5P5VgAORlEy_DIIKtFEwYGJMyYAtjVxrJ6VsgNO_JtipebI9CZajkBr_IVWFMKGqEw/s1200/100_0025.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpwXOkXas6dtMt7XcaEtr4BPifYMnoTYf8ts4-rA1L1MNpIzrvtsF7vn4fFlwgmtlLVLVYzB1lyfFVOR4YVSG18nLORs2WfHtHRpng8uqB4xJri6UxfoQ4tOnKN_4YP2BN-3Wt4DweN1hD9bmg8-f-f9Q2NH48c0Oo24IyEVa-ITMnjl92xqryT6LFYUk/s1000/100_0293.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhbtEDASijLXxmYxbY8tN2tOssl1UybJBMPGjjgazLiSkTd-iifTTb2dmbt6Y3QtmeyT9kJafuHKw0pfHYB2RG9NX3Pyl-j0e0_QW03DjBZpxrqCjtMs9crPKnA8g4ulOuvShXEMGFP9T8tREq2RNq0TC2nE0CG0a_1E-mviG9aMZAyTcVMOq2CPknrrtY/s1000/DSC00832.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUBmYLBGOjuw8U8Nrlp8MMY_8PexHLfVT67_1uRCBKrylmTVxF2nNzjgGg-A_vJoqBhWj5WucEio47J4koneHUma4z5JYx1S7V0sn4LL0Owd4trSDlXa_gQdgkWrQIF2D-qknYA5CFTREou6ayqM18rI7El9tC61Nd0fu0KqpPI_pbT96DPGvbsfY7P-o/s1000/IMG_5656.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3B1ReuowQqgpdi7vXjV1UFpGICkaU63YcKcm-3siWdy09E9clHlrIVhHhwY8c9u7kH77q_zsdOAQ-zpBlrSaVUfwOycbYWbpXVPDPCqLPjlNt1t3DlepeqkfQTrPaG57yJLGGgxJPHo9P-gM1F8lCo_LkcKje4lNjEYXZnOoF_hFBVcySt3L1f1LTAco/s1000/IMG_5666.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhM2ySbialUNA9Qmn-IXqRFJDfdyxD_ZVdwpYAdhp29UAMtsYplpkaE9BaDz8-9SIQpbAOfmRRzZBmQhRIfqWsEu_M-_R20d8po2cBLbUXE8FNEJGm6oybhEVGXyAkyIGnUkXLbJRPbSo7WyjFk3ZCRuIUyCZVd2R7-6tBz_LuNxLEWpxZeybhom05xfOg/s1000/IMG_8453.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLn34EnFZHdUrVVAplFZ76yI0f9D4pubWGEVAOsMwm1JnVsHl2WoGOChLlJbJqvGVVujA3C4J8tjGJX5bWWbPuSLNm_aPxBBNe1wZLnNhiTRHmJTW88OA78dVpjX0QPskyte9t9vAao_-RzQ3uIn9g9o7BsF60obmI9v0LHJGLzFl1CS2pYDB7TaJAsgQ/s1000/IMG_9168.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjT1xvGDoL0qqqNUKckafItNzjtHXifW3GztS3OpA3_-G0jjLeObw7gw4K1aZ5gYBWEMNS9P-8sqhYdLjMqkGJNIDl5prrHbP1shp7ihYw4kzO6iFumxgr19AdNwJbRdclu93HwhDq5U8ghILKWW145WoP1NAxihjtaozKzsRuvvTQIQHNlEw9DZRXOcD8/s1000/IMG_9189.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2T2igUT9nkAVIhuwQ3WQKGgCmCCJCCG_JmF0y3zCGs2Cs07fWqJJXyrRyBnHQOzmFSCfxrYsJmpnUccGUgRiix_O7f5mENw8T6oko6RosChWLJoKHqNE51iJ82IFJvvmJu9J-yYWV7q_S_Kj9bTjzk_WyrAOOcqnb_3GyRmU90fZIUa6X8cVTYMvymZk/s1000/IMG_9297.JPG',
    ],
  },
  {
    id: 'plateia-dafnou',
    name: 'Πλατεία Δάφνου',
    category: 'Χωριό & σημεία αναφοράς',
    lat: 38.639947,
    lng: 22.099143,
    desc: 'Η πλατεία αποτελεί την καρδιά του Δάφνου και ένα από τα χαρακτηριστικότερα σημεία του χωριού. Στη σκιά των μεγάλων πλατάνων βρίσκεται το κατάστημα του χωριού, ενώ δίπλα δεσπόζει ο ιστορικός ναός του Αγίου Νικολάου. Αποτελεί διαχρονικά χώρο συνάντησης και κοινωνικής ζωής των κατοίκων και των επισκεπτών.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieXogkKHCsj6uzsXGeOWt-mOmXa5eO9DyYPAUYhBTOgDuBrJVOyQjBhHGRU0TJD9BmXlD-bVCd3IkzwjUYEvwMYr5qftNpXo05BGwqKx8c2wjOgMnjr0Sw81eGWYvxB_Dsufl6B6fJLx9kNLAISXThH1L_xzBHArsbbKZhhyphenhyphenh_EpRSlYqf19ZsgFYz_6o/s1200/20200605_101855.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiMFUZF-q4a69dt9HRo2lOyGpgjjfJmP1D9jM7Q3igoP5S2DAcUZOMDUUjNH6ri6QanDGhd6Rz0cTSnba6gGmG54StKQhJRUTcLFr8hX6c5SbFisaewu_XpVyOc6lk-3zWIBvwt9rg5bEYmgcsAlcyEGUfYtEMbxiUpnnQYEMJkVQPq_-2DoEZc2hsz0nE/s1000/100_0021.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOSQHxtfgSZt12rUgsZ7j-ASTYDW3BeVQdDZcQxXx7yxNZsWgaggnHeyg-L0HM-V_wh9t-qyOSE9UKpGQ0b4pazfzrqmyyvfl9KW5lJQmtQpeTd9FJcqLntLXwpQ32r-a0AbO2_w2bsT_dqCXOclAI_1Ps8NBIO7z5KSWYsA1ILwFofSVfhqkcjQiFgzY/s1000/2639_1077221421338_1550328620_30199568_6311359_n.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_bHi7V6RjFNHujdr8V1sP_clIBtok2cRHqhSibtp-lF6m5k2jxdxtAG0BQjAzYvQrrZHGZPg5IncCDxCq28GwBGAe_YUG39KqwuVSsQ3dFrer5Y3jUP72THKpQJjaNTZFlVY6TWuwZWMNsQtzO7Jacws9pWiIneybEDEuvoX9-LhbdC-Lf40XuUqj0eE/s1000/20200605_103640.jpg',
      'https://blogger.googleusercontent.com/img/a/AVvXsEj8-hB5FwEcE7z58hQyeDNJLP15YIHyEB9PGSNDTa5g6tLKSa2qlShU590v46Rjz1tXDElFMiB492D443u7YBza58JEiDD656hEW9TXZ8vjzrI8hh_iW3KtCyrTu-zTnsZXoBi83NJX3cA7cMNNYrQbsADfwYey-C892aY6X0R0h2cwJYe-RB8V92kC74s',
    ],
  },
  {
    id: 'dimotiko-sxoleio',
    name: 'Δημοτικό Σχολείο Δάφνου',
    category: 'Ιστορικά κτίρια',
    lat: 38.639964,
    lng: 22.099709,
    desc: 'Το παλιό διώροφο Δημοτικό Σχολείο του Δάφνου ανάγεται στις αρχές του 20ού αιώνα και συνδέεται με το κληροδότημα Συγγρού. Αποτελεί ένα από τα χαρακτηριστικά ιστορικά κτίρια του χωριού.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgua0UWUiSiIBsQYpDhAkH41P2J1vk8ZkbnYf5bSra10YLCp3sygPlJUNTxB5zRAEZWjyJInYGKXXYpFb9FxIPUsXL05jcK6555AbLxtSY496LlaI1QMdLObpoiflecna6RVLrq-mERyggIdtvbatIuw_7_ZCAoMH0zLiyTz3eK6K-bbV_KgNqmAeCq9TY/s1000/DSC00836.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgf-WPiZoGnfVhltRasbSDYHzngZA9cuOVsv32hSraztksH2aeTbou2iRMcWZttutl6VNj8vpnDcfkUruxoIWExAZld6xf-6CdZuWzUwDFebXsgOGqWkqo0I8lLtYsqw-cDr8sWEyaeZgoylepdlxVIBR8B_J4X36H49XsgGFi2nmLV0uH9N9U3P2oBqIo/s1000/DSC00499.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTws3P6emcdYFseBIXuwootwqM4F_PNa78EM9gbMtfXuYp1aY9tiIxPpJAdFlEoCImeAsCtB0x5-yb6hzbxrmqfAgsDDGwFVwV8vDA_0wA6SYbYnVaIuO8eh8DmEeqMfumepCbC2KKb8v9UW3I0BGacDBls84J5Ad9PjOP217lZ8VbE7YAVoBjBpdG5as/s1000/DSC00030.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLkjR67kwNybHl7XxTUnuaz9dbb2BAVONy0MDP08TfJnISfm473WOzpqkgC03CYlQ-qhl6Mix9oqCToULbGxiRqhzgefMI-RR0DFlCvpeoiwL0vXEy3CMVoVSKigDX4lrdLS-vp_OOvG4NbnPP_SejxGa62x4EQoU0pKoGcAxuf0UQvvJl60hYnG6DF0w/s1000/DSC00837.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGALQK62UH03G4OqPSBjDz-tJcaqptXLSpslZr6DCZAU3ww_XIN1-5T8TnWXyDLiX7OhbdafEfPyyOP8wJojZo1xNkCnAvtzCchebIuV70W2o-ixPXFmjx_8TXgn90bm9903lHnCayRC1uj9cV0D5vr2SZq-6p6tLvPt7jSQfhvCHZsao4Otm_a9Ac01c/s1000/DJI_0037.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPYlB8BGSc5JN7KmSByHsqfgV0gJmovDiW5e6kvgSmFL4c539rU1L6aJT3t_p4blNrXdPJqSbF027hCUxHDxEQgnprxc8azKTpxhihOy4NLhK1fPjTMaG9WmGvII4vdjClmQM5hebUbEEUhaYII56ZamPs9CXf5VBVR-ksor378nDAauaR9jTSKCIy4Uw/s1000/%CE%95%CE%B9%CE%BA%CF%8C%CE%BD%CE%B1045.jpg',
    ],
  },
  {
    id: 'profitis-ilias',
    name: 'Προφήτης Ηλίας',
    category: 'Ναοί',
    lat: 38.643884,
    lng: 22.109434,
    desc: 'Το εξωκλήσι του Προφήτη Ηλία βρίσκεται σε μια εντυπωσιακή ψηλή ράχη ανατολικά του Δάφνου. Η ιδιαίτερη θέση του πάνω από τις βραχώδεις πλαγιές το καθιστά χαρακτηριστικό σημείο του ορεινού τοπίου.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7JIJBzALAzgI374abypy9U4FmHdfmpjvq22JKVxDl4y-qkZpvyeNUnT6tmGP72xhVUNPe-kWCxlPQiw1yfd2VbIDB22lUQPX7CpapiI3i5cBNdehgMeznYRH35EcJp2SZcq6FffTNt5QDXBxKOVFTBYO5FmM1l7lVgwFSMZpbcmtGh1pjsE9jQgoGG0M/s1200/dji_fly_20250420_114538_421_1745148360586_photo_optimized.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0Vvkep-my6Cwrfq5Y_cuoJTfA1e8RKL8IzlK1Y1gYftuh7g6YJ4R5IJJ6vSRn3ETePnZ4lwzuW8BFMZzEEI7xejIs5-0PlEthC6-i0vMM9hXdWX4i2N-huQIKsBchAp3Pk5PHJeNaCdgt6B4hpNZtVYBoBrHgqrbWoTscChe3HKi_rAJuHkptVZXG1o0/s1000/10942971.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCCqcWSytP8-8HSaw9i_b_esOC_bRpkcmJC8pPFOLHx-o0BE8PtI0-9MVW_ig6Qd1_E4rSKJHgy1H7NwuRag8DYbumpzxNNk8-Y3RdIUDMg0ayfwxiXUEeF53oRFOeq05MnX5WOWFZZFfNllGJhT039-OEYbGgty7NEW3DXJBMWdm1aoPDc692tZg7tnc/s1000/DSC00931.JPG',
    ],
  },
  {
    id: 'koudounospilia',
    name: 'Κουδουνοσπηλιά',
    category: 'Φυσικά τοπόσημα',
    lat: 38.636563,
    lng: 22.107561,
    desc: 'Η Κουδουνοσπηλιά είναι ένας ιδιαίτερος φυσικός βραχώδης σχηματισμός στο ορεινό τοπίο του Δάφνου. Ανάμεσα στους απότομους βράχους και το ελατόδασος σχηματίζεται χαρακτηριστικό φυσικό άνοιγμα, δημιουργώντας ένα από τα πιο ξεχωριστά σημεία της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjfvWSPwRK4LDUGj94fPPVIQkDLA9WObIqq8LjO6wcXWaMjaaw5lxtXRN-OzFND2IAXPwpL9zCeJJQgiJ1HZFMfq9NhqPDfbm_KzsoNRt2iJ5ySrYmBY_OqL62C_sQ89CKi9BeXG34gxftGFU2Attapeu6HRVkaStaH5C4ctaeVr8BBR-97BcxmIrzwBA/s1200/dji_fly_20260222_125740_0047_1771762122326_photo.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0LVDJ-4t9qkHTNUrhSiyPXYvTSjk4OoXlV_qxympeJvwfnlMLGo5vs6Km-ede9e_kYHQEc6dUXogUuCHrFZd6FsqV0tf3Vv0GZRZpK82EjJVthtRMwt5vwZiKTvyQYoCCLUXCnDKwfa4e6PY2FyBuFIQq2Qa8eCusn0HOQIw8T-B455iqOJKstUsowlQ/s1000/dji_fly_20260411_115022_0003_1775917040686_photo.jpg',
    ],
  },
  {
    id: 'kakia-skalitsa',
    name: 'Πέρασμα Κακιάς Σκαλίτσας',
    category: 'Φυσικά τοπόσημα',
    lat: 38.64734,
    lng: 22.110782,
    desc: 'Η Κακιά Σκαλίτσα είναι ένα χαρακτηριστικό φυσικό πέρασμα στο ορεινό τοπίο του Δάφνου. Οι απότομοι βραχώδεις σχηματισμοί δημιουργούν ένα στενό και εντυπωσιακό πέρασμα, μέσα σε ένα άγριο τοπίο με θέα προς τα γύρω βουνά.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhzqvNtwFod_Yb4nG7WUh3TIjr_kSe4M_CncmmTpbPal4jB6yVRRfCGhRCX1hkXgpRp8zKWFkfc8-a3o7YSXqatSIfFCg_AHVdRNkwWqMm50_3oV3wU2BuBoEJhiWYaaDnDF7CNlwn-a2BUwu5d-_i2lmRWW7JkwEKucalh-qev6T6931fVtVZqY5gsoHs/s1200/dji_fly_20260408_120346_0059_1775654683205_photo.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEityhXq8KJc85ER76zb80TRoIRlw-IkMcvkSa_YzeJBQIskAUJA87uT6K-pls2Pkl52diyYql8PgnQ3YwI-o1NB7KOb1uz_2oui0h2CTFD5BGRJmRY80kpwhPKlB9QQF1duFxOLWTfeE6Or58dQPkdXm0Oy3fczoJbkn4K8p4D48A6CbZ9WLs10zGF-fNM/s1000/dji_fly_20260408_120426_0061_1775654680478_photo.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7vN_GfoGcuxDsdwXoMPz1EGL2SYO7x3l_1YHXoMUARng0N0jwWjQQvcHHHvRjFDLS5c4GUTfMyWUVOg8Gc0zOlACw7OPvDLBDEEH54_Pr-eySSvzGgAAyVOigaz4zveZy-XSAk90KsYu-B5T0xvzN_xrKUl-J1ZX46FQHYEB3VhQ4cNlkqsqJmvcvsB0/s1000/dji_fly_20260408_120440_0062_1775654679146_photo.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqPaKX_YFDOu8zuoiVOZqAzXy5UOYj1jo_vST2n-2PGWNEc0TxjMPRglA9karWs754lU5Rt7blpbqL0j4eog4SBouajDbDOtrrLiRMXKy9x4Iy1AD1fNDlsTKDJZbrUOn8yxgWeCfMC1M9wbdacT9hQGcdjI-RWb13cdYl-57taPLEBsyKBRO2kmZnLBI/s1000/dji_fly_20260408_120526_0067_1775654672431_photo.jpg',
    ],
  },
  {
    id: 'spilia-apokleistra',
    name: 'Σπηλιά Αποκλείστρα',
    category: 'Φυσικά τοπόσημα',
    lat: 38.644424,
    lng: 22.109287,
    desc: 'Η Αποκλείστρα είναι μια φυσική σπηλιά σε απόκρημνο βραχώδες σημείο της ορεινής περιοχής του Δάφνου. Το άνοιγμά της διακρίνεται πάνω στον βράχο, μέσα σε ένα ιδιαίτερα άγριο και δυσπρόσιτο φυσικό τοπίο.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlqyk3o-Lp4JnzdPWVBAXcAnWl-p1SVFBZdLl_CBL7kYEmIJFVahIHyd7cXqPmqnz-CpiP8_AgYJtJoqRZ3SWMXRSR7lrsO1BAiMnfBU4BRsMZFKKB8W1qA1C7ulZ21_riYbNT6WRgDktHx9ZMlByKvWJvK-1IDoMxyCVpQzk4kcPSwrpd3xZn6l4CbFE/s1200/dji_fly_20260408_131500_0083_1775654432484_photo.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJkpB7YLx16iN8ArbvEtod_0J-bX1ccfT9Q8m5sfTLCxbIJYXu-KHbYaLw6RFWnqpvKDM7HOaY0Hxn5TVUh4BmQKF9xLLX3oV8YLJg5C5l2miPPzvnEJ_WZDNN02EFR7rAPLgYwoqLJhzmi_uI3bl8cJPgMvLm668KHSdMFFRH0jSHrMlpClHQ0WhyyRA/s1000/dji_fly_20260408_131510_0085_1775654430102_photo.jpg',
    ],
  },
  {
    id: 'drougovrysi',
    name: 'Δρουγόβρυση',
    category: 'Βρύσες',
    lat: 38.638248,
    lng: 22.09743,
    desc: 'Η Δρουγόβρυση είναι μία από τις χαρακτηριστικές παραδοσιακές βρύσες του Δάφνου και σημείο αναφοράς του χωριού. Η πέτρινη κατασκευή φέρει την επιγραφή «Δρουγόβρυση 1916».',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4nLoQzb6UDs4fuBZ2S0Q_r_1WyDfMy2R3TJrQmsOY1dTrbAg886YEOHODrW7doaOLo6kF0ARF6yOrFJo0iROSwi9GkFkX_eGFBXNv9QoZEtQeS1az7ruKWXpbzKu4Tt-NKeRgtT7j2nRZthDB2Fc0kY7QAZ2tGJfXkGoauuqiF-Ggna7ZS6f_d4Ex_h0/s1200/DSC00538.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVXAo5QWhcmHbQVd_ltd81ekec18C3HJNiMhRBWOJKSzYEWZzOBOegTEhCnCRP4O9nUFxST5-AnVCQ558YQJEJP44tOrncTUxavztMFUoZqe5VAeK33PQvPSUMV8EpNnOCbzsLt8RWsoTOF-gxXli7ITr2w2achrFjG4tA3GZAhsXBnE_NdemsADqk7rE/s1000/14126301.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgN7rE1j4M2dqqSba0sOaFDMxsvskEeDftwRk55xmlL6RuYO3A8Qav4zZCMdeAsLT98SEDLieoMt1PaS5v3anpM_88neou9nH2TEGqpOcNP3qu4NK_-9dcHCm5k2aqykwzMolhTLKp7tTWQtqkdegDAdsNHDtAS_hvd4zAW6FOkfY7bkVCci2swztPWnoc/s1000/DSC00537.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgMLcMJJbHg50BMwN2VVoOtqcDzNWTiFBKQIeGtB6oIL5KApr7jkMOGSdi0FeMN9F_aIGTQ85lBzO7wbI-rXK-tca8EmWdKUwVZMvzPSpguwixmsdkPXbh5JTl-Ow560ILYyp_z4aOBzd7hHNyv2yvCCfLQJA0SnCV3PM9Ns33ohv8asW2Cz9NgQzqJ0Ss/s1000/IMG_5648.JPG',
      'https://blogger.googleusercontent.com/img/a/AVvXsEiaBzYGWc1i5VVkSASe3hpP__eEgqaYrqUXn5HHYiTI0aQYTYiTGIvJF39I2iogP9LQEAsNb7ChA1CzhBLSTIV2j44UQ2eg6HMU9dS6nowk3R_LQCb4vz6ykOa3MvbhCA-bW56fqmC28zyKTvwcMcvknvn1YYNJece395hDmKY1Ez738mLgnYpTn0e9U98',
      'https://blogger.googleusercontent.com/img/a/AVvXsEhLjcEgBXquD7mvutfZW0w6DQkJGUAMxntfK4eMquZDJjUtBqthwVeknCPN7Al1S47dGrY08qRISaV8sToVf5ponzN4zx5Z7L2et3yLLMrn6p6LSrz1iFAiA7bgHJiHYGd8wAMbPXzRemiSUnyyyjtvp0qMFX-5BUAt6mWJSvJMIre_nEPsupSAaXp68t8',
    ],
  },
  {
    id: 'skrekovrysi',
    name: 'Η Σκρεκόβρυση',
    category: 'Βρύσες',
    lat: 38.640085,
    lng: 22.098472,
    desc: 'Η Σκρεκόβρυση είναι μία από τις παραδοσιακές βρύσες του Δάφνου. Οι εργασίες ανάπλασης του χώρου έχουν ολοκληρωθεί και σήμερα η βρύση και ο περιβάλλων χώρος αποτελούν ένα διαμορφωμένο σημείο στάσης και συνάντησης.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEivC8O60q-vWJImvxlGfRR2IyhF5_ABs3qV8vOs1OTf9XHIzhqoMgEZh7kc9zM5Ap3P0fCF6Jk8bGBzILxQlIyHFz33nDIW04wcBZCYJu_48aQbYkyCLcx2Vo3XV5ue6jH7FpYI-J5PPJlnBz0yUSxY-CMZ5B_T9OnwO9pFW0qyrL8IR1HVWI7wg0E-l8o/s1200/IMG_6656.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi19ArlrO32bjZVkmLqPt7kZEw34bu0EV6Z79vDOS7pYPyBWEONPPdUnwjHArL5s2E0b6EsTShdefKjf4BRJF88SMzJ6fLGHsJbrCuH7XWwG3LIhuVvZOUskdCD9pko2v_XTTPNT0SEqYon7VTOJSk7NcGfAXOslqrnI-FdSwBNsb2wWYncBFpStD8tY6I/s1600/%CE%A3%CE%BA%CF%81%CE%B5%CE%BA%CF%8C%CE%B2%CF%81%CF%85%CF%83%CE%B7.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXaCM87zziiDvJn00WYjDAXUsf_-oWSJQjQw8OIsksV5tXPQDVXiOEyxcAc7H0WCXGDIO8iMjV_CVuneVlsPMxPpWZOq_kfCusv4uKqHalumHaEowWdBJ3QXc0N901YoA79gW1jsw590l63HaJcmn3qUTJumjf1kPnJYKMVDjHC6P9rXVs034D7uRi3Y0/s1600/%CE%A3%CE%BA%CF%81%CE%B5%CE%BA%CF%8C%CE%B2%CF%81%CF%85%CF%83%CE%B7(1).jpg',
    ],
  },
  {
    id: 'ai-liovrysi',
    name: 'Αη-Λιόβρυση',
    category: 'Βρύσες',
    lat: 38.640032,
    lng: 22.111291,
    desc: 'Η Αη-Λιόβρυση βρίσκεται μέσα στο ορεινό φυσικό τοπίο του Δάφνου, περιτριγυρισμένη από έλατα. Η πέτρινη βρύση και η γούρνα αποτελούν χαρακτηριστικό σημείο της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhZkd95ImD1xijcPosQwnq2xczM08zPGG6Y757fpKLZnjaA86vXfhn0GzLSEUHsDHT2NdM5XvGLdvT65OwbYk-LxHjf1lm_0o5wl1ewuFbELLPXsmJ2uHG735Lfz5xZhZGLAVZ23uRfUI80owFbLaaPlegE6hP1xnZjQ47TxYnNUhNbm2_-HNEoVLjhgyE/s1200/IMG_6608.JPG',
      'https://blogger.googleusercontent.com/img/a/AVvXsEjQ4yV63rbYCY1LuQ9Ue_y65lszIcaQNDp5cN7YOPwPaxxuacpClJyFyjnDGHvnJZtpgpz2WotNW2t8V6KkC0QXoBWAjVod8vGMMzsvVpykVi2bMCuThZWQOWyUhXeCV4wOzft8caJEptXOLLl6-1ycNcA3AjJh8nbcpGckQXx6wVxW_QfvqvYU-tclJZA',
      'https://blogger.googleusercontent.com/img/a/AVvXsEivuWLaUX3TA2aH01cQmmUOv_KOZQgvz8XeYTnHuOyi3srf77flaDmIELSOA1C4xxyD0NwLimLONd9tOpDoUISXTgpyTP3v-7eIWXUZSPzMuoxjIY1tGEd0aHUnYTj1m3rxBnmmgOABy6ad7E-2JYOKZtSElHf1pT8ZS2QHWUZTJs2ql_UwiocJA5eR_cg',
    ],
  },
  {
    id: 'neromylos',
    name: 'Νερόμυλος του Νικόλαου Αποστολόπουλου',
    category: 'Παραδοσιακά κτίσματα',
    lat: 38.646569,
    lng: 22.102207,
    desc: 'Ο παλιός νερόμυλος του Νικόλαου Αποστολόπουλου αποτελεί χαρακτηριστικό κατάλοιπο της παραδοσιακής αγροτικής ζωής του Δάφνου. Στις παλαιότερες φωτογραφίες σώζεται η εικόνα του με την παραδοσιακή στέγη από πέτρινες πλάκες, ενώ σήμερα η στέγη έχει αντικατασταθεί από κόκκινη κεραμοσκεπή.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEihoxnefqTKPLZcR_FNfQKwBWAvmUKJ_-jrvO6nhv3MrSv_tRD-yLIOvMGBIaYmVCuJksY058hIjpO7K_R9Q6qWtGeWvUhyphenhyphen73emLAhj9u0Za4OYHbKwPmjeBVVNl6MpFRTZ4imJI-_f4NeD-p9FEtj04TDZ89wwb1V7PRI6GqmEnNH2Rqnxnq8zhDkseKA/s1200/DSC00294.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgv5gp5pa6uhLu7r0piWjqR83PYLeBuupkj58QEGEqMqNzLNwl8c5pfBmOGklrpwq2m4yWfGd0niQMDxl9ekcvyvUiq0nAGuvH0mFRoYu1Ix50IIg1wJK-mMU3L06682aHgSr-jdq_0jeg4WHl8tYTZiQJzuqSfihl9JU889Q3nEyhrHPJ4fHYtRLIhdEA/s1000/DSC01002.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxb3BiPZDDX0-aLPNgPkstOIIBxNimSpnD5ODYWgdEMjplwcgwDG6PchjNpTNtjeilJ5_SmDDwJ1DRA5pCEqatalS9_6uC88RNbqTRUBmZTlxfBZOBXMDjptxL54VN3BVZil0vMSe2MW9WeR1GfySlRiNrdH128wLtCkInvgUkjJMnm7anRC5RZ9LRdP4/s1000/DSC00295.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi73-43TGpBQchpv9mjxkdgoXnCMDjvH_FU80YwNGdHP5utzlgSc7m4AXdfVTqD0wruKQE9wpzwb10sMUMYKKUhLFCNDHCV5MTFJKtFbtmxORVFODk0rp_blN28Q4paJ6P7cdR-sEhd3tQZOZBQrzp_hD9RrUGUmbg4hf5FY0LARv-UVeGepeXwI_TPvn0/s1000/DSC00292.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiefMQzKJhzWKFKlZByABw3WZH7xGB_KL8vALE325KGumdXrAs1pRgGYX6i74p2kA7Tgd5cz29dgsxPFotyqJsDbO41BsSPZz890s8sPdvAvNUXgJ-3GzmNgfrwB-nVcjeE9AEVUmVnX___cpzL4_tWk5ta7GUqMnj48zo-vCYl0vmg5szuu_hm8TAeKCw/s1000/DSC00022.JPG',
    ],
  },
  {
    id: 'gefiri-xontorema',
    name: 'Πέτρινο Γεφύρι στο Χοντόρεμα',
    category: 'Παραδοσιακά κτίσματα',
    lat: 38.639278,
    lng: 22.096306,
    desc: 'Πέτρινο γεφύρι στην τοποθεσία Χοντόρεμα, χαρακτηριστικό στοιχείο του παλιού τοπικού περάσματος.',
    images: [
      'https://blogger.googleusercontent.com/img/a/AVvXsEim61QJuxjp3III3WlLs7fpgGbifLUMJht0NFqfs4PPqxLjh5exurD855tlitvBERsSD1EU9AC1HfGRptCObXLBWgqgNDy_1TNlfSjL0nkbweQ17-zXyc0mH5TvWsk6xNOZH5KK_OjFiTy4-tITV3XvxPUA8OrQxFIQkPA-5afF1dKHT1XMVFk_Of9SCN8',
      'https://blogger.googleusercontent.com/img/a/AVvXsEjcdvBNL4g96KboXGDx-olfB1e18TleqT8_uvT9ywwaDiid_64tm4jpUnRfMQDguGmYxlHMFHlqbLDjM7vt32VkLAs7MXqMPn7OV7Bc4bMu5POl8j9JAZ-fjoCEbxZp1UAK2H4FR3s-vBcfPnFcosLCmLPDDSt-3IfFT2IH2WdMzC1ED-NWCr42ofuLWyk',
    ],
  },
  {
    id: 'gefiri-kokkinos',
    name: 'Γεφύρι στον ποταμό Κόκκινο',
    category: 'Τοπόσημα',
    lat: 38.645494,
    lng: 22.101529,
    desc: 'Το γεφύρι περνά πάνω από τον Κόκκινο, μέσα στην πυκνή βλάστηση και το βραχώδες τοπίο. Το φωτογραφικό υλικό καταγράφει και τη μεταβολή του περάσματος στον χρόνο.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYiUV3g4NAtg2VDPfbw71fRUuNw0qkOkl7FyfZVbmOUKRAS_SNA4fkNxwMcLfhmb8apm9dENMoCGAW27uTOcHZnwXvyOzcpIqZ17-NIgw_Xd-of8gxS4EGTvVzTIRsNLMnKp3cI3x0DD_Zzy2xXlrE92zxIZVJAYSQV8D9H_L5I_yHPJBXVXrS2G0YrIY/s1200/DSC00955.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3qgDQM_VVvkIhXU5OQLrLS4EJ6KpHuJRTqNmVNsddL_YO_URt8SUXL5l64Tb_Aq1DvBV8TZt7Gkm8qxcFDupGQ5zNjHfr67yqmDtpnC0SpLvr-E4ZxWiXLT4sHE_NMyylb8xhyvQMbKjgd-3brkLotmJ9kFgxEfJHFEJx090o6e8FKC9rpJRpIb5BMdg/s1000/DSC00018.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg8zPzN9i1-2lR5rojUo7knXsGyOj4qNAdVKk-HW9W7fz5L-BpdXhwHHbSelmlgAtzaAf1z91aEDf03E38pYS7peA2MckNj_6XsBXu3eEWaWUAcYFag4Tx3KcIN8oSqkav-QTDZY4zq7POZhk0gfI_w7sTUuBBgprdsRhm1Xskn624slZi-BIT6EHFtSBc/s1000/DSC00016%20(2).JPG',
    ],
  },
  {
    id: 'mnimeio-pesonton',
    name: 'Μνημείο Πεσόντων Δάφνου',
    category: 'Μνημεία',
    lat: 38.639863,
    lng: 22.099315,
    desc: 'Το Μνημείο Πεσόντων του Δάφνου είναι αφιερωμένο στη μνήμη των συγχωριανών που έπεσαν για την πατρίδα. Στις μαρμάρινες επιγραφές του μνημείου αναγράφονται τα ονόματα των πεσόντων.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg6Q5Fqh9-dh2e6UxxfTLFIR9T7VMCClKd00RrCnUE6k53y8dBrB51WctjJ52Nxqot9fUQLMc5_JIKiU9zJNaBdtLksBRltvg41Bn6V-VsXE8ZT-4pozrvIdsmCmF1vKfU9NDhQGScgciU3QB8DH4bv5YdGb6MNNc1UPvaXoy2kTZ6Kvv_iew5M5Uqiio0/s1200/20211028_121103.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgdcaG5OCB57l0dGtjhzgwiAKsWBS3QR3xucK76tXvdnR4LfwgST1bM6ihcyXojV0acxts_HXj6Q0otgyPXCP9Dr_b3VJbYYk-8Kbo9kVGfd4EkXR8cDJe_qe5Bicq7mgXkJPbfS0iZuvCtdkYTwvA3ymSr2xYkZrtg3DVcHN0Uv7suMC1S_ak3613_qI/s1000/DSC00058%20(2).JPG',
    ],
  },
  {
    id: 'makrylakoma',
    name: 'Μακρυλάκωμα',
    category: 'Τοπόσημα',
    lat: 38.64014,
    lng: 22.116837,
    desc: 'Το Μακρυλάκωμα είναι μια χαρακτηριστική ανοιχτή έκταση μέσα στο ορεινό και δασωμένο τοπίο του Δάφνου. Για πολλά χρόνια χρησιμοποιήθηκε ως χώρος για τις στάνες των βοσκών, πριν εκείνοι ανέβουν με τα κοπάδια τους στα ορεινά Βοστινιτσιώτικα λιβάδια.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhpTwrlkvA989igOzX4ys7cqod6ENcrkFoGz8ZGqpgXWeAZZ5tbTY54mmpNQ2DR5dNv9nTVxGecFHsuFZlIW1SNM2SViU-LlZKSticGnk3Hax49tMy7p6TqcNvwhDlLLynKCt6-Jp_wJdOGnuQbOAmvBQSmnRchRZlB1ZjdYp3B4Wehjk564lgkDCz9g6I/s1200/DJI_0087.JPG',
    ],
  },
  {
    id: 'ntelemi-kotrona',
    name: 'Του Ντελέμη η Κοτρώνα',
    category: 'Τοπόσημα',
    lat: 38.637585,
    lng: 22.095473,
    desc: 'Του Ντελέμη η Κοτρώνα είναι ένα χαρακτηριστικό τοπόσημο του Δάφνου, στην περιοχή του Όχτου. Ο μεγάλος φυσικός βράχος δεσπόζει στο ορεινό τοπίο και αποτελεί αναγνωρίσιμο σημείο της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtrJcvbvn3M9Qxj7p1TYjfqk9LNQIjo-8R8HG0ntHmpQsKLHj7RwO1eE6MlsDGZbAZSztvDrSTXj3OG9iclHXlWQJ6T65uIAOKPisL80NYEz7Qb209Jjp3My30NMstBU70F4UTG3GHJnFlCOhIks7Boidgq_X0CiJPGBbirvGgIOQ56ayUNM4q5Q5ryG8/s1200/DJI_0158.JPG',
      'https://blogger.googleusercontent.com/img/a/AVvXsEjvwPvtz4_-cwvfTJLEFDHOHa17ytwZcg6meI88W4NdNOlBDvVvUt-YjsO3NGRv5keuo8fdukKgITe6Mt2gf9AgKx_JKf0cSlHm8BRMsuDKUQdf4-MYD6VKkmBMpRLOB95Sk-kWbxgJ7O4bHfshNGLMd5W4h3h5tutGD1yqmSwGvs8EJHJiuw3eK4nCpp4',
      'https://blogger.googleusercontent.com/img/a/AVvXsEjjN2FOGKmdeyK5RoZqKUFBKzapazYKrAN1ziR4eZLymjKCik9q0WHqr0bz1cWg7jlTraUzk0UIeA-DG-yzFyg97V0pMvj1KacWHJRpeW3Al14UnorKoUK-_0n74yoFrHgBv6ClZL_DK0L4yJj32CnM0Qug27HBVyB8oSvo64xD7GQbfM9vwX1n4Tv6qg4',
    ],
  },
  {
    id: 'pagkaki-oxtos',
    name: 'Πέτρινο Παγκάκι στον Όχτο',
    category: 'Χωριό & σημεία αναφοράς',
    lat: 38.637472,
    lng: 22.095583,
    desc: 'Πέτρινο παγκάκι στην τοποθεσία Όχτος, ένα χαρακτηριστικό μικρό σημείο αναφοράς του Δάφνου.',
    images: [
      'https://blogger.googleusercontent.com/img/a/AVvXsEhNFqgSYb_Ll-tUMaFwJSQEqPn_q-cwvOHlBuE5rnc7RjWlZJERAoXAk3hms437VtL3jW4rLmEJLwDeEGmWoY8Ap_iCzW96Dj1JWyfih5-V-kNiSfbmadHVsss2JLJ3Eu8ulzrMB01MeLnYA8OvoWVVFLb0XqyNvdE1uj1D38fQIl-PTf75U0LLj9smGWI',
    ],
  },
  {
    id: 'panagia-koimitirio',
    name: 'Παναγία — Κοιμητήριο Δάφνου',
    category: 'Ναοί',
    lat: 38.644483,
    lng: 22.100743,
    desc: 'Το εξωκλήσι της Παναγίας βρίσκεται μέσα στο κοιμητήριο του Δάφνου, σε κατάφυτη τοποθεσία έξω από τον κεντρικό οικισμό. Ο λιθόκτιστος ναός αποτελεί ένα από τα εξωκλήσια του χωριού.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgol-urHVB08lEd54hR7gvftsrItpcAcWOIJ11TcxhnQrmgNCAuOSAPA8MuySwWWvr_oz7V620bz2w02kV6_chV2EUY-VH3s1EZk3hXtIETLysZMcJatSvdUfqW9UYZ_KMjlveNEF6WIgXWCD0uXwo8SPAsQ1wsl839wvYxG8wJ6lKh5KR73TLfbb5f6dU/s1200/DSC00314.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhsSFwMtB4kn-SxL7DeOubv4N4YD8Ttk27nFCLZc9-sRtjqLdAnQa0-zfdPgFQkhwTaskG42PZMzVZaIFzt45-R4drXvB-lB0oTyUKtyLRN2lean3U3AsjJV3rQKsCGI0gJemvwJOQQJb8WiQ30EbsfaaEaBvPgF5dWkUSYZaq3CQnWyt42BzYG1lviAwk/s1000/DJI_0134.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEio8gj_Yt00gosM6WPVXKiTKvorLLt19c_YlBPJzlVPNDs5c_1r5oTfxYOEIrtZ3p9JGasNukLE8-D1Jwk6oQ9wJYTIr5J8Kg8KezlUFlHKpHRs5GK7puBZLpIlnKD8KzT_pEd0Kn63rpuzuHU7eybDT13cSJ7LrleGWOdSjEtNb5odsFmfZdmLFTipOXc/s1000/DJI_0137.JPG',
    ],
  },
  {
    id: 'agia-triada',
    name: 'Αγία Τριάδα',
    category: 'Ναοί',
    lat: 38.634859,
    lng: 22.092862,
    desc: 'Η Αγία Τριάδα είναι ένα από τα γραφικά εξωκλήσια του Δάφνου, μέσα στο ορεινό φυσικό τοπίο της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNEf3I4botuTSPfh0aWKy-Y6z22e7Hwu4zzK6JJ7YUpKeE4gs1XTEpQRMNEHJyfeH69T95kUAXjwXLzf4F3K-2JCU5Vd2yZwX7HZMbBtIOvWCk508ODoHkRgC7fH5G7mdkyAFxAMyNVZNyGG7EisStRj4SQftgsa2CAxfbiEx_n-gzjp-zw7bvFfFRVwE/s1200/DJI_0065.JPG',
    ],
  },
  {
    id: 'agios-athanasios',
    name: 'Άγιος Αθανάσιος',
    category: 'Ναοί',
    lat: 38.636584,
    lng: 22.095682,
    desc: 'Το εξωκλήσι του Αγίου Αθανασίου βρίσκεται μέσα στο ορεινό φυσικό τοπίο του Δάφνου, ανάμεσα στα λιβάδια και τα ελατοδάση της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2J-u7LHXdHO1p9mP6Srv47BuKGJRFgMSjxc0SSaG5zln-PUS3zFTa79g3zoviWbMpIoJOqUgthQviYcpPuODjBjx834tLAmXDhMDfwcww89Tz_K0CPF4dPRBK29HXxvgqQ15dqG1pXgi8SosxY-8I97lvdF2RJiH3Jn_ObTY6chR6Vz3esEzd9_oAZe0/s1200/100_0012.JPG',
    ],
  },
  {
    id: 'agios-panteleimon',
    name: 'Άγιος Παντελεήμων',
    category: 'Ναοί',
    lat: 38.62413,
    lng: 22.087569,
    desc: 'Το εξωκλήσι του Αγίου Παντελεήμονα βρίσκεται σε μια ήσυχη ορεινή τοποθεσία του Δάφνου, μέσα στο φυσικό τοπίο της περιοχής.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVRP2q7-xzo1QSE0exLiXGMkTYj32IGDhWSsxVeHMXxgSQcjsU3_Kcnpj1AYN6kYCLdpJFNBgulShZW08ydOymKb2G7abb1QmIaVPSxX1MFsjQ-M7z9Vxy1kNJYBSUj4ZVnj1lALdkVsq8FFRA-dhxVKb1ZOnZwzN-PzeEfl3cnLy3l6ZrzCKgbMTgslg/s1200/100_4076.JPG',
      'https://blogger.googleusercontent.com/img/a/AVvXsEh7eZKzTu67D31vNWWKy5u0LNLndKy9pUL2aa6OmweCYOgQrEdR0XVlHs616DK_Xwb8YMNGPFSQGMMEp6dNUN9Lo7gzY6ypQPEwcRT8W2QmT_T3RUoXvSkHYf0SMA3uyTxKhnNaWApDf9sCoSSDl_t3d-QGluh6HhaWsiAgcgdLYwALYxaRP70XgoxWeX8',
    ],
  },
  {
    id: 'ekklisia-stavrou',
    name: 'Εκκλησία του Σταυρού',
    category: 'Ναοί',
    lat: 38.6375684,
    lng: 22.1087901,
    desc: 'Η Εκκλησία του Σταυρού βρίσκεται μέσα στο ορεινό φυσικό τοπίο του Δάφνου.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0wORRpX5W6nBpaYD6zSfbuq13rPJAopTZin_7KOPAa-uIUWk-2araZzg3GAwUnQCLTXCRkXU3K2OCyfSSJ0plBJnU_JIRR5_cwNaff1CvzzDVKjG2bZAF0GfqwQbobKCcU835m39l1Bw2UAeyUxZO49bcHo2jzR4q0kJsxPpCDtpA3BBxAdrjW6gwLq0/s1200/IMG_9214.JPG',
    ],
  },
  {
    id: 'agios-ioannis-apotomi',
    name: 'Άγιος Ιωάννης — Αποτομή Τιμίας Κεφαλής',
    category: 'Ναοί',
    lat: 38.6455662,
    lng: 22.0985384,
    desc: 'Το εκκλησάκι του Αγίου Ιωάννη βρίσκεται μέσα στο φυσικό τοπίο του Δάφνου.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgixgsG4TvHvy8H-llb7UfYQbDHtK6jLSSvp1xNc5DcOJg45ZbD7k3xoCsVR9tPRk3GR54kzL0bhqIlcdxGreXmh1OzrvcWQ7A-L_MAzOAS9o-CHN9_76ib2bBBHmZGH42PrHIeLRFd3rv2ILvFQwv5l8-uHgXvT_hcVftSQHZZ9Zas2HQ0XiMaXpVZytU/s1200/DSC01060.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjomJjM5MN-wof56c1WMOO1rj5soaHlrBAyOC4LTqqNVr17u6x86T6MxD2TfS2kakHxYcrm7MIdR5PF2pkpWs1IodbJ1EVT4E6hUd6234F9nTt04NVQezKdOSdW37Jw4Y0EISYPV2X9WdVhQLrL-KsBFlS2O5qbs__W9qwLjhKRXfn-L7pGTDrbzhk4-fw/s1000/DSC00306.JPG',
    ],
  },
  {
    id: 'agios-ioannis-prodromos',
    name: 'Άγιος Ιωάννης ο Πρόδρομος',
    category: 'Ναοί',
    lat: 38.6411286,
    lng: 22.098425,
    desc: 'Το εκκλησάκι του Αγίου Ιωάννη του Προδρόμου βρίσκεται μέσα στο φυσικό τοπίο του Δάφνου.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhkHtDApgmjS_WfB8sBqNpuUa2LGMqR0Q9vo-sFAtAw05ZZC9z-J16O6zIVNFa2At3uQ1zEBxbbSWGcu63loh5a2fOT3NQZawEam_9vwGBxEENJMffzsdOYEZ-lpm4s9n4q4CEN5YViE7kQwqCdEi5oHCSluaFauW82-2Izf9OHbvEr7E8EN0NV_ufROuU/s1200/IMG_8492.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjsCypijOweV3X1aaAJFSQSiuam_iwqLnul7DDPWnY7axlA7Xkc0WiBxuuMWtlLDD1qpOpjYI9k9DZMD1UMMfyofmonoiXsx9lEe4tmlLOiTNdEUdGCp-wKoM5gelrc9TOy9lhcAGdTi8OugQsnjhmNfwsxUhF2G1H2x_YButd0NExD-o9-7uIh9lwGy9k/s1000/DSC00026.JPG',
    ],
  },
  {
    id: 'ereipia-taxiarchi',
    name: 'Ερείπια Αγίου Ταξιάρχη',
    category: 'Ναοί & Εξωκλήσια',
    lat: 38.637633,
    lng: 22.107243,
    desc: 'Τα ερείπια του Αγίου Ταξιάρχη σώζονται μέσα στο ορεινό και δασωμένο τοπίο του Δάφνου. Στον χώρο διακρίνονται τμήματα παλαιάς λιθοδομής, τα οποία μαρτυρούν τη θέση του παλαιότερου κτίσματος.',
    images: [
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1a60R0Cj474RQopmRrXQ8oCO1LKuzdW_134ADUOQeCpQ9hYgg_RXJw29Fr2rpdFfmTJafmvOmKMK17Yhyphenhyphen0rmqL8lV-aIFI02YlCqzZWze8D1F5sewD59XHIWPqRvZbVJ8aSuJ7_nQDeneS5hng0usbl3IYaRiGzfoxmJtJyH_zoH8ZLWV72oYyTMoPWs/s1200/IMG_8548.JPG',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnyGAU5hciT-i92TegxDyfQBt6O2nhdUcQNLS4TjmHIa1Q8zqR8NHDQUh1yDpotVjVo0AnmavVWrsa0EPhVNu4nLMMBXW0ufmeuBBXdx6nCug4nG99pDHN5qAOXH4R_2_aFBkaQsMCHSLyyPIdgTuZZ1Me-nDSec0oiVSAq9hgnImWKIGyhVyhSie0F_c/s1000/IMG_8549.JPG',
    ],
  },
  {
    id: 'agia-sofia',
    name: 'Αγία Σοφία',
    category: 'Ναοί',
    lat: 38.6360023,
    lng: 22.1000236,
    desc: 'Εξωκλήσι στον Δάφνο Δωρίδας. Σημείο χάρτη (συλλογή φωτογραφικού υλικού σε εξέλιξη).',
    images: [],
  },
  {
    id: 'agios-georgios',
    name: 'Άγιος Γεώργιος',
    category: 'Ναοί',
    lat: 38.6384535,
    lng: 22.1018546,
    desc: 'Εξωκλήσι του Αγίου Γεωργίου στον Δάφνο Δωρίδας. Σημείο χάρτη (συλλογή φωτογραφικού υλικού σε εξέλιξη).',
    images: [],
  },
  {
    id: 'agia-paraskevi',
    name: 'Αγία Παρασκευή',
    category: 'Ναοί',
    lat: 38.640674,
    lng: 22.095617,
    desc: 'Εξωκλήσι της Αγίας Παρασκευής στον Δάφνο Δωρίδας. Σημείο χάρτη (συλλογή φωτογραφικού υλικού σε εξέλιξη).',
    images: [],
  },
  {
    id: 'agios-dimitrios',
    name: 'Άγιος Δημήτριος',
    category: 'Ναοί',
    lat: 38.6513981,
    lng: 22.0897152,
    desc: 'Εξωκλήσι του Αγίου Δημητρίου στον Δάφνο Δωρίδας. Σημείο χάρτη (συλλογή φωτογραφικού υλικού σε εξέλιξη).',
    images: [],
  },
];

export const NEWSPAPER_ISSUES: NewspaperIssue[] = [
  { num: 96, title: 'Ο Δάφνος · Τεύχος 96', driveId: '1Qpc6KtVn1QaJWKGhgzhgEw9zulVf58FI' },
  { num: 95, title: 'Ο Δάφνος · Τεύχος 95', period: 'Νοέμβριος 2025 – Απρίλιος 2026', year: '2025-2026', driveId: '1cXmlH29kmfUrHcWvnpoG5IbJfYSqZRz0' },
  { num: 94, title: 'Ο Δάφνος · Τεύχος 94', driveId: '13cTyy9Sw6tehs14vtN-Z6OxPg4VbjbXn' },
  { num: 93, title: 'Ο Δάφνος · Τεύχος 93', driveId: '1RXrYMMBMFNIBTok1XkBz5sRUqK_KpaOU' },
  { num: 92, title: 'Ο Δάφνος · Τεύχος 92', driveId: '16WrsSreZSSzgzHj4JwnLsGhFE7n5a8wk' },
  { num: 91, title: 'Ο Δάφνος · Τεύχος 91', driveId: '1DlBivzVkbfe0LRkor6jubeOjmd6ZBEVA' },
  { num: 90, title: 'Ο Δάφνος · Τεύχος 90', driveId: '1O-GlsXhBD2r6dYKbDFqxS889cjphgSRy' },
  { num: 89, title: 'Ο Δάφνος · Τεύχος 89', driveId: '15fDqAh06Xw3G1RqhXb73Kx0_T0Ye-pmY' },
  { num: 88, title: 'Ο Δάφνος · Τεύχος 88', driveId: '1mELCd_exVDaGqz2auO7qHnz2YpFy32K9' },
  { num: 87, title: 'Ο Δάφνος · Τεύχος 87', driveId: '1OdZm-iP3sFGhLXOqY0DrUR_jn7ueXbMj' },
  { num: 86, title: 'Ο Δάφνος · Τεύχος 86', driveId: '1oAeJZL9dQyfJbKVNGes_u422jkGQHl2e' },
  { num: 85, title: 'Ο Δάφνος · Τεύχος 85', driveId: '1SD1e3plXICXQTZu8UXZZZexX64isteJa' },
  { num: 84, title: 'Ο Δάφνος · Τεύχος 84', driveId: '1jYzf2zB9E-b5OOipecFS6xNQekZ1q0CY' },
  { num: 83, title: 'Ο Δάφνος · Τεύχος 83', driveId: '1shb3DXAOIMAY1n9Cyg06J7n_k9n4h1UZ' },
  { num: 82, title: 'Ο Δάφνος · Τεύχος 82', driveId: '1p87DrdSuzE8k7BpnEERVnqRVRPGKuBb4' },
  { num: 81, title: 'Ο Δάφνος · Τεύχος 81', driveId: '1hbbOlQ2_jhHJUltYOFgBgcEo3-wo57EJ' },
  { num: 80, title: 'Ο Δάφνος · Τεύχος 80', driveId: '1ownzGK_CjNxIptrKkVQz4mrmYF6L46Nw' },
  { num: 79, title: 'Ο Δάφνος · Τεύχος 79', driveId: '1rTnGipgz70c8di1Zp0tEXsu-9fGkhSBZ' },
  { num: 78, title: 'Ο Δάφνος · Τεύχος 78', driveId: '1o2LUCfZLpw4tpnk68QY7Ryl17YqmrOas' },
  { num: 77, title: 'Ο Δάφνος · Τεύχος 77', driveId: '1sWTgthQfntmlsl8gcYvfDu__C__bwLwm' },
  { num: 76, title: 'Ο Δάφνος · Τεύχος 76', driveId: '1j0gfwy8mdEI7ReuISoPebpCb11Me_ZHF' },
  { num: 75, title: 'Ο Δάφνος · Τεύχος 75', driveId: '1CkH6NfbQbFCj8FIXpyrGOdQjDKluc5N8' },
  { num: 74, title: 'Ο Δάφνος · Τεύχος 74', driveId: '1_s6gHTJTJ9XmgohqfpQ4hF9S6pWwu_yT' },
  { num: 73, title: 'Ο Δάφνος · Τεύχος 73', driveId: '1odjXqP5ua2Qz-cMyS_6cIsHX2ERRTOvt' },
  { num: 72, title: 'Ο Δάφνος · Τεύχος 72', driveId: '1OyOEMJhkn9VE8CHCpxUzi7MAp9qj_JmK' },
  { num: 71, title: 'Ο Δάφνος · Τεύχος 71', driveId: '1il0a6A4-7VxzNNxlVy6y-7lWZ-w6hwEw' },
  { num: 70, title: 'Ο Δάφνος · Τεύχος 70', driveId: '1axR6Yddy2IZar38-1ftrr7EgFeDYe2Om' },
  { num: 69, title: 'Ο Δάφνος · Τεύχος 69', driveId: '1cD6a0ueycy-k2pOnfigXD7cCv4bqvbzu' },
  { num: 68, title: 'Ο Δάφνος · Τεύχος 68', driveId: '1PKANT7OuQhu2KNmNlOau0VCNEmv9yj0q' },
  { num: 67, title: 'Ο Δάφνος · Τεύχος 67', driveId: '1AhHrK3uENh_o2zZep9oKcnri4WKImori' },
  { num: 66, title: 'Ο Δάφνος · Τεύχος 66', driveId: '1zqO5mqTgIX-38A1GRO2V0BRsYg0Eufed' },
  { num: 65, title: 'Ο Δάφνος · Τεύχος 65', driveId: '1wLzN_V7VfbSamrk_4D72Wqp1JmGhu_Yy' },
  { num: 64, title: 'Ο Δάφνος · Τεύχος 64', driveId: '1NxL9UmVuKlcYSzQgI3B3MX4K1sD46zKe' },
  { num: 63, title: 'Ο Δάφνος · Τεύχος 63', driveId: '1cWlr2nTROiC8-5nNxn9mlXkaezWJrYik' },
  { num: 62, title: 'Ο Δάφνος · Τεύχος 62', driveId: '1y-nwI_nrPu0ROANAnuyXeKzF4BY7rCYB' },
  { num: 61, title: 'Ο Δάφνος · Τεύχος 61', driveId: '1C1Igv3jqUBAPUIWbxDdKFcMBbPUvxfrJ' },
  { num: 60, title: 'Ο Δάφνος · Τεύχος 60', driveId: '1V5I0xkMLa9EvY32B2alzDQjETT3sp8tw' },
  { num: 59, title: 'Ο Δάφνος · Τεύχος 59', driveId: '1TkqugDEhIfPT7jz6tegJpVJiVrYh29cQ' },
  { num: 58, title: 'Ο Δάφνος · Τεύχος 58', driveId: '1fecWPDHCP5wq2SWDy5r8T0mHy4a42LFt' },
  { num: 57, title: 'Ο Δάφνος · Τεύχος 57', driveId: '1_DrHxrRnTmmhLgl-GqvGvem2pBuLCUX9' },
  { num: 56, title: 'Ο Δάφνος · Τεύχος 56', driveId: '1FkChIWfNT3sWHMLGak01kSkk9wjTlqJd' },
  { num: 55, title: 'Ο Δάφνος · Τεύχος 55', driveId: '1iF_2SfOLTGj5pnIGqnUAX5wuq1e-7zxz' },
  { num: 54, title: 'Ο Δάφνος · Τεύχος 54', driveId: '1P5IoHIwQriVdh8H561OpSh1uxvLrOmlK' },
  { num: 53, title: 'Ο Δάφνος · Τεύχος 53', driveId: '1UclSFBgBcCvoYutM4CVC2KABFAzL9l9Y' },
  { num: 52, title: 'Ο Δάφνος · Τεύχος 52', driveId: '1j7aZfNmAFcfMuTWP3Zb6DGImFp-0eDLq' },
  { num: 51, title: 'Ο Δάφνος · Τεύχος 51', driveId: '1uevBAtrraku2_Q6wtYkfXlXkL4NASrmf' },
  { num: 50, title: 'Ο Δάφνος · Τεύχος 50', driveId: '1gWo9Lx4EL6q6CajzT_RU32xR7UwGpLtu' },
  { num: 49, title: 'Ο Δάφνος · Τεύχος 49', driveId: '1bELDbKhs69E8u243kiFanwMPAEgw7H9P' },
  { num: 48, title: 'Ο Δάφνος · Τεύχος 48', driveId: '1ld6TZliGIaROqeWK809sD9lCmJgODRXs' },
  { num: 47, title: 'Ο Δάφνος · Τεύχος 47', driveId: '1QqTMPyHOEhtpp0h7TZ6I25XDz9CxSA0O' },
  { num: 46, title: 'Ο Δάφνος · Τεύχος 46', driveId: '1Yo-B-okGVUbinCLMmT5bnn8sew7Xpd-J' },
  { num: 45, title: 'Ο Δάφνος · Τεύχος 45', driveId: '1EjMugb09M_QyR10vGpDJPZAyxDGScsA3' },
  { num: 44, title: 'Ο Δάφνος · Τεύχος 44', driveId: '17RAtpqVupG_Syip1VLhejGTpQqRML5Hi' },
  { num: 43, title: 'Ο Δάφνος · Τεύχος 43', driveId: '14hmTRAOEZGRgFeZTUQ6wjYdR8UqoGXfy' },
  { num: 42, title: 'Ο Δάφνος · Τεύχος 42', driveId: '1b-B9urR6LIUijp0waBSZI7x3BjYePtwn' },
  { num: 41, title: 'Ο Δάφνος · Τεύχος 41', driveId: '1cGiGlLDok9pCqV2JKFXb7laNsohLYKCS' },
  { num: 40, title: 'Ο Δάφνος · Τεύχος 40', driveId: '1wIwhhROPeWk30bNtssQ0kGXeZYk-Lyt9' },
];

export const VIDEOS: VideoItem[] = [
  { title: 'Οι δασκάλες κι ο Άρης: Εικόνες του Εμφυλίου στη Φωκίδα (Istorima)', youtubeId: 'F4s4xOxnDbA', url: 'https://youtu.be/F4s4xOxnDbA', desc: 'Ηχητική μαρτυρία της Σοφίας Σκρέκη από τον Δάφνο Φωκίδας (αρχείο Istorima, 14:28).' },
  { title: 'Εκδηλώσεις Ένωσης Δαφναίων Δωρίδας Καλοκαίρι 2025', youtubeId: '5foJiPFDvpc', url: 'https://www.youtube.com/watch?v=5foJiPFDvpc', desc: 'Στιγμές από τις καλοκαιρινές εκδηλώσεις της Ένωσης στον Δάφνο.' },
  { title: 'Οδοιπορικό στον Δάφνο 1988', youtubeId: 'SnXQEyM7w6Y', url: 'https://www.youtube.com/watch?v=SnXQEyM7w6Y', desc: 'Σπάνιο αρχειακό οδοιπορικό στο χωριό μας το 1988 — πολύτιμη ψηφιακή μνήμη.' },
  { title: '«Περίχωρα» του Δάφνου', youtubeId: 'Q2SkVNVPWAg', url: 'https://www.youtube.com/watch?v=Q2SkVNVPWAg', desc: 'Εναέριες λήψεις και εικόνες από τα περίχωρα και τη φύση των Βαρδουσίων.' },
  { title: 'Ιστορίες από τους παλιούς του Δάφνου', youtubeId: 'SClMe81U0FE', url: 'https://www.youtube.com/watch?v=SClMe81U0FE', desc: 'Αφηγήσεις και μνήμες από τους παλαιότερους Δαφναίους.' },
  { title: 'Μεταφορά προβάτων από τα χειμαδιά στα ορεινά βοσκοτόπια', youtubeId: 'CqBNrw1WfYQ', url: 'https://www.youtube.com/watch?v=CqBNrw1WfYQ', desc: 'Η παραδοσιακή μετακινούμενη κτηνοτροφία προς τα Βοστινισιώτικα λιβάδια.' },
  { title: 'Ο καταπράσινος Δάφνος στις αρχές του καλοκαιριού', youtubeId: 'ywHSq1MizDs', url: 'https://www.youtube.com/watch?v=ywHSq1MizDs', desc: 'Η φύση και τα νερά του χωριού στην αρχή του καλοκαιριού.' },
  { title: 'Δάφνος Δωρίδας (Dafnos Doridas)', youtubeId: 'G4A-c8TMyT8', url: 'https://www.youtube.com/watch?v=G4A-c8TMyT8', desc: 'Παρουσίαση του Δάφνου Δωρίδας στις πλαγιές των Βαρδουσίων.' },
  { title: 'Dafnos 24/07/2022', youtubeId: 'lXuY-F8PLcg', url: 'https://www.youtube.com/watch?v=lXuY-F8PLcg', desc: 'Καλοκαιρινή περιήγηση στον Δάφνο (Ιούλιος 2022).' },
  { title: 'Ένα μικρό χωριό στην καρδιά των Βαρδουσίων (1050μ)', youtubeId: 'SqddeByln3A', url: 'https://www.youtube.com/watch?v=SqddeByln3A', desc: 'Εικόνες από τον ορεινό Δάφνο σε υψόμετρο 1.050 μέτρων.' },
];

export const ORAL_TESTIMONIES: OralTestimony[] = [
  {
    id: 'istorima-96',
    title: 'Οι δασκάλες κι ο Άρης: Εικόνες του Εμφυλίου στη Φωκίδα',
    narrator: 'Σοφία Σκρέκη',
    origin: 'Δάφνος Φωκίδας',
    researcher: 'Δημήτρης Μόσχος',
    archiveCode: 'EL-14600',
    duration: '14:28',
    summary:
      'Στα χρόνια του Εμφυλίου, η μικρή Σοφία Σκρέκη φεύγει από τον Δάφνο Φωκίδας με τα μουλάρια για να αγοράσει προμήθειες σε ένα άλλο χωριό κι όσα βλέπει στον δρόμο μένουν για πάντα στη μνήμη της. Το βράδυ της Ανάστασης, αντικρίζει για πρώτη φορά τον Άρη Βελουχιώτη.',
    audioUrl:
      'https://istorimaplatformstaging.blob.core.windows.net/895e8137-a97d-498e-ad59-50ab76b3328d/895e8137-a97d-498e-ad59-50ab76b3328d.mp3',
    youtubeId: 'F4s4xOxnDbA',
    istorimaUrl: 'https://www.istorima.org/podcasts/96',
    archiveUrl: 'https://archive.istorima.org/interviews/EL-14600',
    spotifyUrl: 'https://open.spotify.com/episode/3RpKQXAZCyBlEjH76Lyb3D',
  },
];

export const HISTORY_TIMELINE = [
  { year: '1760', label: 'Ανέγερση Ι.Ν. Αγίου Νικολάου', labelEn: 'Agios Nikolaos Church built' },
  { year: '1821–28', label: 'Βοστινιτσιώτες αγωνιστές της Επανάστασης', labelEn: 'Fighters of the Greek Revolution' },
  { year: '1836', label: 'Ένταξη στον Δήμο Κροκυλείου', labelEn: 'Municipality of Krokyleio' },
  { year: '1912', label: 'Συγκρότηση Κοινότητας Βοστινίτσας', labelEn: 'Community of Vostinitsa formed' },
  { year: '1916', label: 'Κατασκευή Δρουγόβρυσης', labelEn: 'Drougovrysi stone spring' },
  { year: '1927', label: 'Επίσημη μετονομασία σε «Δάφνος»', labelEn: 'Officially renamed to Dafnos' },
  { year: '1935', label: 'Ίδρυση Ένωσης Δαφναίων Δωρίδας', labelEn: 'Association founded (1935)' },
];

export const HISTORY_SECTIONS: HistorySection[] = [
  {
    id: 'intro',
    heading: 'Δάφνος Δωρίδας (Βοστινίτσα)',
    headingEn: 'Dafnos Doridas (formerly Vostinitsa)',
    text: 'Ένας ορεινός τόπος της Δωρίδας στα 1.050 μέτρα, δεμένος με τα Βαρδούσια, τα νερά, τα λιβάδια και τις γενιές ανθρώπων που έδωσαν στο χωριό τη δική του ξεχωριστή ταυτότητα. Στις παλαιότερες πηγές το χωριό συναντάται ως Βοστινίτσα, ενώ από το 1927 φέρει επίσημα το όνομα Δάφνος. Κύρια ιστορική βάση αποτελεί το βιβλίο του Χαράλαμπου Κων. Θάνου «Ο Δάφνος Δωρίδας – πρώην Βοστινίτσα» (Αθήνα, 1975).',
    image: HERO_COVER_IMAGE,
    caption: 'Πλατεία Δάφνου — κάτω από τα αιωνόβια πλατάνια',
  },
  {
    id: 'history',
    heading: 'Ιστορική αναδρομή & 1821',
    headingEn: 'Historical Overview & 1821',
    text: 'Η καθημερινή ζωή διαμορφωνόταν από τη γεωγραφία: τις πηγές, τις διαδρομές προς τα ορεινά λιβάδια και την ανάγκη σύνδεσης του χωριού με τις γύρω περιοχές. Στο βιβλίο του Θάνου διασώζονται εκτενείς αναφορές στην περίοδο της Ελληνικής Επανάστασης, με ονόματα Βοστινιτσιωτών αγωνιστών, αιτήσεις και πιστοποιητικά που συνδέουν κατοίκους του χωριού με τα γεγονότα του 1821–1828.',
  },
  {
    id: 'renaming',
    heading: 'Από τη Βοστινίτσα στον Δάφνο',
    headingEn: 'From Vostinitsa to Dafnos',
    text: 'Η παλαιότερη ονομασία του χωριού ήταν Βοστινίτσα (ή Βουστενίτσα σε διοικητικές καταγραφές). Το 1836 καταγράφεται στον Δήμο Κροκυλείου, το 1869 υπάγεται στον Δήμο Υαίας και το 1912 συγκροτείται σε Κοινότητα. Το 1927 η Κοινότητα και ο οικισμός μετονομάστηκαν επίσημα σε Δάφνο — όνομα που η τοπική ιστοριογραφία συνδέει με την αρχαία ονομασία του ποταμού Μόρνου.',
  },
  {
    id: 'daily-life',
    heading: 'Άνθρωποι, εργασία & καθημερινή ζωή',
    headingEn: 'People, Work & Everyday Life',
    text: 'Για πολλές γενιές η ζωή στον Δάφνο ακολουθούσε τον ρυθμό της γης και των κοπαδιών. Η γεωργία και κυρίως η μετακινούμενη κτηνοτροφία συνέδεαν τα ορεινά Βοστινισιώτικα λιβάδια με την Αττική. Παράλληλα, το χωριό διέθετε ράφτες, μαστόρους, καταστήματα και τεχνίτες που στήριζαν την τοπική οικονομία.',
  },
  {
    id: 'churches',
    heading: 'Εκκλησίες, εξωκλήσια & πίστη',
    headingEn: 'Churches, Chapels & Faith',
    text: 'Στην κεντρική πλατεία δεσπόζει ο Ιερός Ναός Αγίου Νικολάου, κτισμένος το 1760 — τρίκλιτη βασιλική με τρούλο και διατηρητέο μεταβυζαντινό μνημείο. Γύρω από το χωριό βρίσκονται πολυάριθμα ξωκλήσια (Παναγία, Προφήτης Ηλίας, Άγιος Ιωάννης, Άγιος Παντελεήμων, Αγία Τριάδα, Άγιος Αθανάσιος, Αγία Παρασκευή κ.ά.) συνδεδεμένα με πανηγύρια και τοπικές παραδόσεις.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyh3rYe1cSP3qgmK6qMeh4NcM_lcQq1hRV_jKaghf0TMcMP477wMYl03NYXtLxtr2vmpDkj0ZRqnk4YGTmTbyt_vtUoJzhWGtwV7cCgHIdHPjh_yXILyjRW6Hjt5P5VgAORlEy_DIIKtFEwYGJMyYAtjVxrJ6VsgNO_JtipebI9CZajkBr_IVWFMKGqEw/s1000/100_0025.JPG',
    caption: 'Ιερός Ναός Αγίου Νικολάου (1760)',
  },
  {
    id: 'school',
    heading: 'Το Σχολείο & η κοινωνική ζωή',
    headingEn: 'The Old School & Community Life',
    text: 'Το παλιό διώροφο Δημοτικό Σχολείο ανάγεται στις αρχές του 20ού αιώνα και συνδέεται με το κληροδότημα Συγγρού. Για δεκαετίες υπήρξε όχι μόνο χώρος μάθησης, αλλά και σημείο συνάντησης, κοινωνικής ζωής και διαμόρφωσης γενεών Δαφναίων.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgua0UWUiSiIBsQYpDhAkH41P2J1vk8ZkbnYf5bSra10YLCp3sygPlJUNTxB5zRAEZWjyJInYGKXXYpFb9FxIPUsXL05jcK6555AbLxtSY496LlaI1QMdLObpoiflecna6RVLrq-mERyggIdtvbatIuw_7_ZCAoMH0zLiyTz3eK6K-bbV_KgNqmAeCq9TY/s1000/DSC00836.JPG',
    caption: 'Το ιστορικό διώροφο Δημοτικό Σχολείο Δάφνου',
  },
  {
    id: 'nature',
    heading: 'Φύση, νερά & διαδρομές',
    headingEn: 'Nature, Springs & Mountain Trails',
    text: 'Ο Δάφνος είναι άρρηκτα συνδεδεμένος με το νερό. Οι βρύσες, οι πηγές και τα ρέματα ήταν απαραίτητα για την καθημερινότητα, την κτηνοτροφία και την οργάνωση της κοινότητας. Η Δρουγόβρυση (1916), η Σκρεκόβρυση, η Αη-Λιόβρυση, τα Βαρδούσια, τα ελατοδάση, ο ποταμός Κόκκινος και τα πέτρινα γεφύρια συνθέτουν ένα μοναδικό ορεινό ανάγλυφο.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4nLoQzb6UDs4fuBZ2S0Q_r_1WyDfMy2R3TJrQmsOY1dTrbAg886YEOHODrW7doaOLo6kF0ARF6yOrFJo0iROSwi9GkFkX_eGFBXNv9QoZEtQeS1az7ruKWXpbzKu4Tt-NKeRgtT7j2nRZthDB2Fc0kY7QAZ2tGJfXkGoauuqiF-Ggna7ZS6f_d4Ex_h0/s1000/DSC00538.JPG',
    caption: 'Δρουγόβρυση — παραδοσιακή πέτρινη βρύση (1916)',
  },
  {
    id: 'today',
    heading: 'Ο Δάφνος σήμερα & Πηγές',
    headingEn: 'Dafnos Today & Sources',
    text: 'Παρά τη μείωση του μόνιμου πληθυσμού κατά τον 20ό αιώνα, οι δεσμοί των Δαφναίων με τον τόπο διατηρήθηκαν ισχυροί. Οι επιστροφές, τα ανταμώματα, οι οικογενειακές μνήμες και η δράση της Ένωσης από το 1935 συνεχίζουν να ενώνουν τις γενιές.\n\nΚύρια πηγή: Χαράλαμπος Κων. Θάνος, «Ο Δάφνος Δωρίδας – πρώην Βοστινίτσα» (Αθήνα, 1975). Συμπληρωματική τεκμηρίωση: Δήμος Δωρίδος & ΕΕΤΑΑ.',
    image: 'https://blogger.googleusercontent.com/img/a/AVvXsEim61QJuxjp3III3WlLs7fpgGbifLUMJht0NFqfs4PPqxLjh5exurD855tlitvBERsSD1EU9AC1HfGRptCObXLBWgqgNDy_1TNlfSjL0nkbweQ17-zXyc0mH5TvWsk6xNOZH5KK_OjFiTy4-tITV3XvxPUA8OrQxFIQkPA-5afF1dKHT1XMVFk_Of9SCN8',
    caption: 'Πέτρινο γεφύρι στο Χοντόρεμα',
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  { role: 'Πρόεδρος', roleEn: 'President', name: 'Διαμαντής Αθανάσιος' },
  { role: 'Αντιπρόεδρος', roleEn: 'Vice President', name: 'Αλαφογιάννης Παναγιώτης' },
  { role: 'Γενικός Γραμματέας', roleEn: 'General Secretary', name: 'Ράπτης Γεράσιμος' },
  { role: 'Ταμίας', roleEn: 'Treasurer', name: 'Αποστολοπούλου Χαρίκλεια' },
  { role: 'Ειδικός Γραμματέας', roleEn: 'Special Secretary', name: 'Αγγελή Άννα' },
  { role: 'Μέλος', roleEn: 'Board Member', name: 'Μαρπίνη Διονυσία' },
  { role: 'Μέλος', roleEn: 'Board Member', name: 'Διαμαντή Μαρία' },
];

export const ANNUAL_EVENTS: AnnualEvent[] = [
  {
    id: 'pita-xoros',
    title: 'Κοπή Πρωτοχρονιάτικης Πίτας & Ετήσιος Χορός',
    titleEn: 'New Year Vasilopita Cutting & Annual Feast',
    season: 'Χειμώνας',
    seasonEn: 'Winter',
    monthLabel: 'Ιανουάριος',
    location: 'Αθήνα · Μετά την Ετήσια Γενική Συνέλευση',
    desc: 'Το καθιερωμένο ετήσιο αντάμωμα των μελών και φίλων της Ένωσης με ζωντανή παραδοσιακή ορχήστρα και κοπή της πίτας.',
    descEn: 'Annual gathering of members and friends with traditional live music following the General Assembly.',
    icsMonth: 1,
    icsDay: 25,
  },
  {
    id: 'pasxa-dafnos',
    title: 'Παραδοσιακό Πάσχα στον Δάφνο — Αναβίωση Εθίμων',
    titleEn: 'Traditional Easter in Dafnos',
    season: 'Άνοιξη',
    seasonEn: 'Spring',
    monthLabel: 'Πάσχα',
    location: 'Ι.Ν. Αγίου Νικολάου & Πλατεία Δάφνου',
    desc: 'Επιτάφιος, Ανάσταση στον Άγιο Νικόλαο και πασχαλινή σύναξη στην πλατεία του χωριού με τα παραδοσιακά έθιμα του τόπου μας.',
    descEn: 'Holy Week services at historic Agios Nikolaos (1760) and village square Easter traditions.',
    icsMonth: 4,
    icsDay: 12,
  },
  {
    id: 'anoiksiatiko-antamoma',
    title: 'Ανοιξιάτικο Αντάμωμα Δαφναίων & Φίλων',
    titleEn: 'Spring Gathering of Dafnaioi & Friends',
    season: 'Άνοιξη',
    seasonEn: 'Spring',
    monthLabel: 'Μάιος',
    location: 'Αττική / Δάφνος',
    desc: 'Ζεστή ανοιξιάτικη συνάντηση μελών, χωριανών και φίλων του Δάφνου.',
    descEn: 'Warm spring get-together for villagers, diaspora, and friends of Dafnos.',
    icsMonth: 5,
    icsDay: 10,
  },
  {
    id: 'kalokairi-dafnos',
    title: 'Καλοκαιρινές Πολιτιστικές Εκδηλώσεις Δάφνου',
    titleEn: 'Summer Cultural Festival in Dafnos',
    season: 'Καλοκαίρι',
    seasonEn: 'Summer',
    monthLabel: 'Αύγουστος',
    location: 'Πλατεία Δάφνου Δωρίδας',
    desc: 'Πολιτιστικές βραδιές, παραδοσιακό γλέντι κάτω από τα πλατάνια και επιστροφή των Δαφναίων από Ελλάδα και εξωτερικό.',
    descEn: 'Summer evenings, traditional music under the plane trees, and homecoming of Dafnaioi from Greece and abroad.',
    icsMonth: 8,
    icsDay: 14,
  },
];

export const FALLBACK_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Ευχές Δ.Σ. για Καλά Χριστούγεννα & Ευτυχισμένο το Νέο Έτος',
    date: '2026-12-22',
    url: 'https://enosidafnou.blogspot.com/2026/12/blog-post.html',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRj0l4PaT8bhkCijY52YaMWNcBTfDa9h6nVJJoG16TDt3jQksOKrBVe516EP7VgauJJADXoQ_vlUPnacqWfW8G5F4-0f-vELQOHBu2kBdNPdA39uHcZXBSjmdEU73tbUrFQh5trI4ImpUsa7FgpM6z6M_43_Ilpyi3jsEnZZ93s7-IqTpbeVaHghlTs1Q/s1600/euxes%20ds.jpeg',
    summary: 'Το Διοικητικό Συμβούλιο της Ένωσης Δαφναίων Δωρίδας 1935 εύχεται σε όλους τους Δαφναίους και φίλους του χωριού Καλά Χριστούγεννα και Ευτυχισμένο το Νέο Έτος.',
  },
  {
    id: 'post-2',
    title: 'Μαριαλένα Αναγνώστου',
    date: '2026-06-30',
    url: 'https://enosidafnou.blogspot.com/2026/06/blog-post.html',
    image: '',
    summary: 'Η Μαριαλένα Αναγνώστου, κόρη του Ξενοφώντα Αναγνώστου, κατάγεται από τον Δάφνο Φωκίδας και αποτελεί ένα από τα πλέον αξιόλογα παραδείγματα ανθρώπων που διακρίθηκαν σε διεθνές επίπεδο.',
  },
  {
    id: 'post-3',
    title: 'Εφημερίδα «Ο Δάφνος» — Φύλλο 95',
    date: '2026-06-23',
    url: 'https://enosidafnou.blogspot.com/2026/06/95.html',
    image: '',
    summary: 'Ψηφιακή έκδοση του Φύλλου 95 (Νοέμβριος 2025 – Απρίλιος 2026) της εφημερίδας «Ο Δάφνος». Διαθέσιμο και στην ενότητα Εφημερίδα της εφαρμογής.',
  },
  {
    id: 'post-4',
    title: 'Ανοιξιάτικο αντάμωμα Δαφναίων και φίλων του Δάφνου',
    date: '2026-04-26',
    url: 'https://enosidafnou.blogspot.com/2026/04/blog-post_26.html',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOKcH-0F_6OIEIrmJrfEBl6oY6yewchDESETJ3e2lCXNwxLIKKDgNRp6j965gVK4d5Lj3Dwr5ErlsmwniqMd42VQYAHy87ofhrVr23q79IfVk3fElc5Hv9i0Zf0Z_q9-6h0DlZ95m6GHF3AJQZyGxMAIli3fYyop43IVnTZz3j-lsWQDS3oC20mb2Cm7s/s800/DSC00746.jpeg',
    summary: 'Η Ένωση Δαφναίων Δωρίδας 1935 προσκαλεί τα μέλη της και όλους τους φίλους του Δάφνου σε ένα ζεστό ανοιξιάτικο αντάμωμα για να βρεθούμε ξανά όλοι μαζί.',
  },
  {
    id: 'post-5',
    title: 'Ενημέρωση Εκκλησιαστικών Λειτουργιών',
    date: '2026-04-05',
    url: 'https://enosidafnou.blogspot.com/2026/04/blog-post_5.html',
    image: '',
    summary: 'Πρόγραμμα ιερών ακολουθιών Μεγάλης Εβδομάδας και Πάσχα στον Ι.Ν. Αγίου Νικολάου Δάφνου (Επιτάφιος 20:30, Ανάσταση 21:30).',
  },
  {
    id: 'post-6',
    title: 'Παραδοσιακό Πάσχα στον Δάφνο – Αναβίωση Εθίμων',
    date: '2026-03-26',
    url: 'https://enosidafnou.blogspot.com/2026/03/blog-post.html',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh87IPLbj58Nfu_39GWyYGjreAOAGith5n8_6SeanvqAOx6p3h2ELEx3NBwIJAfydhUT7D1MXakq75cFo_7756WlPlq_lZwvL7DwkJUsN43k4ikfSLUIr3dr8Mlboi0_Vv7mv6jJoyQUGqWWsooHuN3n17qRbuG9EjDv3xuOuxsZGYVUW0mGBJlrGNPvxQ/s800/IMG_1892.jpeg',
    summary: 'Πρόσκληση για να ζήσουμε όλοι μαζί το παραδοσιακό Πάσχα στον Δάφνο, τιμώντας τα έθιμα και τη φιλοξενία του τόπου μας.',
  },
  {
    id: 'post-7',
    title: 'Συγκρότηση νέου Διοικητικού Συμβουλίου & Ελεγκτικής Επιτροπής',
    date: '2026-02-01',
    url: 'https://enosidafnou.blogspot.com/2026/02/blog-post.html',
    image: '',
    summary: 'Σε συνέχεια των αρχαιρεσιών της 25ης Ιανουαρίου 2026, το νέο 7μελές Διοικητικό Συμβούλιο συγκροτήθηκε σε σώμα.',
  },
  {
    id: 'post-8',
    title: 'Αποτελέσματα Αρχαιρεσιών',
    date: '2026-01-25',
    url: 'https://enosidafnou.blogspot.com/2026/01/blog-post.html',
    image: '',
    summary: 'Ανακοίνωση αποτελεσμάτων των αρχαιρεσιών της Τακτικής Γενικής Συνέλευσης της Ένωσης Δαφναίων Δωρίδας 1935.',
  },
];
