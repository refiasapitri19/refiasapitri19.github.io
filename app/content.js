export const contact = {
  email: 'refiasapitri19@gmail.com',
  linkedin: 'https://www.linkedin.com/in/refia-sapitri',
  cv: '/media/CV_Refia_Sapitri.pdf',
};

const photos = {
  dryer: { file: 'sugar-dryer.webp', width: 1300, height: 975 },
  lab: { file: 'sugar-lab.webp', width: 750, height: 1000 },
  gm: { file: 'internship-with-gm.webp', width: 1080, height: 810 },
  experiment: { file: 'soap-experiment.webp', width: 900, height: 1200 },
  weighing: { file: 'formulation-weighing.webp', width: 750, height: 1000 },
  standard: {
    file: 'sni-3532-2021.webp', width: 1072, height: 1516,
    pdf: 'SNI_3532_2021.pdf',
    pages: Array.from({ length: 18 }, (_, index) => ({
      file: `sni-3532-2021/page-${String(index + 1).padStart(2, '0')}.webp`,
      width: 1191,
      height: 1684,
    })),
  },
  outreach: { file: 'eco-carbol-workshop.webp', width: 1600, height: 902 },
};

const certificates = [
  { file: 'certificate-fssc.webp', width: 1450, height: 1024 },
  { file: 'certificate-iso.webp', width: 1450, height: 1024 },
  { file: 'certificate-haccp.webp', width: 1450, height: 1024 },
  { file: 'certificate-gmp.webp', width: 1450, height: 1024 },
  { file: 'certificate-k3.webp', width: 1450, height: 1025 },
  { file: 'certificate-hysys.webp', width: 1450, height: 1024 },
  { file: 'certificate-english.webp', width: 1025, height: 1450 },
  { file: 'certificate-cheminar.webp', width: 1296, height: 972 },
];

export const journal = 'https://jss.lppm.unila.ac.id/index.php/ojs/article/view/668';
export const portrait = { file: 'refia-sapitri.webp', width: 931, height: 1160 };

export const content = {
  id: {
    meta: {
      title: 'Refia Sapitri | Lulusan Teknik Kimia',
      description: 'Portofolio Refia Sapitri, lulusan Teknik Kimia Universitas Lampung dengan pengalaman kerja praktik di industri gula, riset formulasi sabun, dan pelatihan K3.',
    },
    nav: [
      ['about', 'Profil'], ['work', 'Pengalaman'], ['skills', 'Keahlian'],
      ['credentials', 'Sertifikat'], ['contact', 'Kontak'],
    ],
    ui: {
      nav: 'Navigasi utama', skip: 'Lewati ke konten utama', menu: 'Menu',
      close: 'Tutup', language: 'View this page in English', theme: 'Ganti mode terang atau gelap',
      viewWork: 'Lihat pengalaman', download: 'Unduh CV', portfolio: 'Portofolio Teknik Kimia',
      viewPhotos: 'Lihat dokumentasi', viewCredential: 'Lihat sertifikat', readPaper: 'Baca publikasi',
      back: 'Kembali ke atas', prev: 'Foto sebelumnya', next: 'Foto berikutnya',
      page: 'Halaman', openPDF: 'Buka PDF',
    },
    hero: {
      intro: 'Saya lulusan S1 Teknik Kimia Universitas Lampung. Memiliki pengalaman dalam penelitian formulasi dan kinetika reaksi saponifikasi, pengujian kualitas produk, serta kerja praktik di industri gula. Memiliki pemahaman mengenai optimisasi proses melalui pengumpulan data secara langsung di lapangan, observasi kondisi operasi, serta studi literatur untuk mengidentifikasi peluang peningkatan kinerja peralatan. Memahami dasar proses produksi, analisis laboratorium, pengolahan data eksperimen, dan evaluasi kualitas produk. Memiliki pengalaman organisasi dalam koordinasi tim, pengelolaan kegiatan, administrasi, dan komunikasi.',
      location: 'Bandar Lampung, Indonesia',
      portrait: 'Refia Sapitri mengenakan blazer hitam',
      university: 'Universitas Lampung', degree: 'S1 Teknik Kimia · 2026', gpa: 'IPK 3,18 / 4,00',
      focus: [
        ['factory', 'Proses & produksi', 'Evaluasi operasi dan peluang optimasi'],
        ['flask', 'Laboratorium & mutu', 'Formulasi dan pengujian produk'],
        ['shield', 'Keselamatan kerja', 'Diklat Ahli K3 Umum'],
      ],
    },
    about: {
      title: 'Latar belakang dan minat',
      description: 'Saya memiliki ketertarikan mengembangkan kompetensi di bidang proses produksi, optimisasi proses, R&D, Quality Control/Quality Assurance, laboratorium, K3, dan lingkungan serta pengendalian mutu. Ketertarikan tersebut terbentuk melalui pengalaman kerja praktik serta penelitian mengenai formulasi dan kinetika reaksi saponifikasi dalam pembuatan sabun.',
      paragraphs: [
        'Selama kerja praktik di SGN PG Cinta Manis, saya mempelajari peluang optimisasi pada peralatan Sugar Dryer dan Cooler melalui pengambilan data secara langsung di lapangan, analisis laboratorium, serta studi literatur dari buku dan jurnal ilmiah. Pengalaman ini memberikan pemahaman mengenai pentingnya menghubungkan data hasil pengamatan dan analisis dengan kondisi proses produksi.',
        'Dalam penelitian, saya mengembangkan formulasi sabun dan mempelajari kinetika reaksi saponifikasi. Saya juga mengevaluasi kesesuaian kualitas produk sabun terhadap persyaratan SNI berdasarkan hasil pengujian dengan mengacu pada standar Badan Standardisasi Nasional (BSN), serta melakukan pengolahan dan analisis data hasil penelitian.',
      ],
      education: 'Pendidikan', period: '2020–2026', studentWork: 'Kegiatan kampus',
      campus: 'Berkontribusi pada proyek PKM tentang biogas dari limbah tahu, pewarna alami untuk ecoprint, dan gagasan pengolahan air limbah tambak udang vaname.',
      languages: 'Bahasa Indonesia aktif, bahasa Inggris baik, Mandarin dasar.',
    },
    work: {
      title: 'Pengalaman dan riset',
      items: [
        {
          type: 'Kerja praktik', date: 'Jul–Agu 2023', title: 'Evaluasi Potensi Optimisasi Sugar Dryer & Cooler',
          organization: 'PG SGN Cinta Manis · Ogan Ilir, Sumatra Selatan',
          summary: 'Melakukan pengambilan data secara langsung di lapangan dan analisis laboratorium terhadap kadar air sampel gula. Mengkaji peluang optimisasi kinerja dan peningkatan kapasitas unit Sugar Dryer & Cooler melalui evaluasi kondisi proses serta studi literatur dari buku dan jurnal ilmiah.',
          tags: ['Observasi dan Pengumpulan Data Lapangan', 'Analisis Laboratorium', 'Evaluasi dan Optimisasi Proses'],
          images: [
            { ...photos.dryer, alt: 'Area peralatan di pabrik gula Cinta Manis' },
            { ...photos.lab, alt: 'Ruang pengujian di lokasi kerja praktik' },
            { ...photos.gm, alt: 'Foto bersama GM dan tim saat kerja praktik di PG Cinta Manis' },
          ],
        },
        {
          type: 'Penelitian', date: '2022–2024', title: 'Formulasi sabun & kinetika saponifikasi',
          organization: 'Universitas Lampung · Bandar Lampung',
          summary: 'Membandingkan komposisi formula, menilai parameter mutu yang diuji terhadap SNI, dan menganalisis kinetika reaksi dari data eksperimen.',
          tags: ['Formulasi produk', 'Pengujian mutu', 'Analisis kinetika'],
          images: [
            { ...photos.experiment, alt: 'Pengukuran suhu selama eksperimen formulasi sabun' },
            { ...photos.weighing, alt: 'Penimbangan bahan pada eksperimen formulasi sabun' },
            { ...photos.standard, alt: 'Acuan mutu sabun mandi padat — SNI 3532:2021 dari BSN' },
          ],
        },
      ],
      publication: {
        type: 'Publikasi · 2025', title: 'Edukasi dan praktik pembuatan Eco Carbol',
        description: 'Menjadi salah satu penulis artikel pengabdian tentang pelatihan pembuatan pembersih berbasis eco enzyme di sekolah.',
        detail: 'Jurnal Pengabdian Kepada Masyarakat Sakai Sambayan · 9(3), 209–213',
        image: { ...photos.outreach, alt: 'Peserta dan tim kegiatan edukasi Eco Carbol bersama produk hasil praktik di sekolah' },
        revisionLabel: 'Naskah diajukan · dalam revisi',
        revision: 'The Effect of Eco enzyme Addition on the Reaction Rate in the Saponification Process',
        revisionDetail: 'Jurnal Bahan Alam Terbarukan · 2026',
      },
    },
    skills: {
      title: 'Keahlian teknis',
      items: [
        ['workflow', 'Simulasi & desain proses', 'Simulasi dasar dengan Aspen HYSYS dan pembuatan PFD serta P&ID dengan Microsoft Visio.'],
        ['factory', 'Evaluasi operasi', 'Observasi kondisi operasi, penelusuran potensi hambatan produksi, dan kajian peluang peningkatan kapasitas.'],
        ['flask', 'Formulasi & pengujian', 'Formulasi sabun, analisis kadar air, serta evaluasi parameter mutu produk terhadap SNI.'],
        ['chart', 'Analisis data & pelaporan', 'Pengolahan data eksperimen dan perhitungan teknis dengan Excel serta penyusunan laporan.'],
        ['shield', 'K3 & lingkungan', 'Pemahaman dasar K3 industri dan kajian akademik pengolahan air limbah.'],
      ],
      teamwork: 'Pengalaman organisasi',
      roles: [
        ['HIMATEMIA', 'Mendukung instalasi dan konfigurasi Aspen HYSYS serta menjadi moderator CHEMINAR Nasional.'],
        ['BKKMTKI Daerah 1', 'Mendukung koordinasi kegiatan dan hubungan antarlembaga.'],
        ['Birohmah UNILA', 'Sebagai sekretaris divisi kajian, membantu mengoordinasikan kegiatan bersama 16 anggota.'],
      ],
    },
    credentials: {
      title: 'Pelatihan & sertifikat',
      items: [
        ['FSSC 22000 versi 7.0', 'Makin Ahli', '2026'],
        ['ISO 22000:2018', 'Makin Ahli', '2026'],
        ['HACCP (Hazard Analysis and Critical Control Point)', 'Makin Ahli', '2026'],
        ['GMP (Good Manufacturing Practices)', 'Makin Ahli', '2026'],
        ['Diklat Ahli K3 Umum', 'Miners Education · Batch 62', '2026'],
        ['Process Optimization with Aspen HYSYS', 'Kelas Engineer · Mini Bootcamp', '2025'],
        ['Fluentz English Test', 'Fluentz · Sertifikat hasil tes', '2026'],
        ['Moderator CHEMINAR Nasional', 'HIMATEMIA Universitas Lampung', '2021'],
      ],
    },
    contact: {
      title: 'Kontak',
      body: 'Saya terbuka untuk posisi awal karier di bidang produksi, R&D, QA/QC, laboratorium, K3, dan lingkungan. Saya bersedia ditempatkan di seluruh Indonesia.',
    },
  },
  en: {
    meta: {
      title: 'Refia Sapitri | Chemical Engineering Graduate',
      description: 'Portfolio of Refia Sapitri, a Chemical Engineering graduate from the University of Lampung with experience in sugar manufacturing, soap formulation research, and workplace safety training.',
    },
    nav: [
      ['about', 'About'], ['work', 'Experience'], ['skills', 'Skills'],
      ['credentials', 'Certificates'], ['contact', 'Contact'],
    ],
    ui: {
      nav: 'Main navigation', skip: 'Skip to main content', menu: 'Menu',
      close: 'Close', language: 'Lihat halaman ini dalam bahasa Indonesia', theme: 'Switch between light and dark mode',
      viewWork: 'Explore my experience', download: 'Download CV', portfolio: 'Chemical Engineering Portfolio',
      viewPhotos: 'View photos', viewCredential: 'View certificate', readPaper: 'Read the publication',
      back: 'Back to top', prev: 'Previous photo', next: 'Next photo',
      page: 'Page', openPDF: 'Open PDF',
    },
    hero: {
      intro: 'I hold a bachelor’s degree in Chemical Engineering from the University of Lampung. My experience includes research on soap formulation and saponification kinetics, product quality testing, and an industry placement at a sugar mill. I have an understanding of process optimization through on-site data collection, observation of operating conditions, and literature reviews to identify opportunities to improve equipment performance. My knowledge covers production fundamentals, laboratory analysis, experimental data processing, and product quality evaluation. My student organization experience includes team coordination, event management, administration, and communication.',
      location: 'Bandar Lampung, Indonesia',
      portrait: 'Refia Sapitri wearing a black blazer',
      university: 'University of Lampung', degree: 'B.Eng. in Chemical Engineering · 2026', gpa: 'GPA 3.18 / 4.00',
      focus: [
        ['factory', 'Process & production', 'Operations evaluation and optimization'],
        ['flask', 'Laboratory & quality', 'Formulation and product testing'],
        ['shield', 'Workplace safety', 'General occupational safety training'],
      ],
    },
    about: {
      title: 'Background and interests',
      description: 'I’m interested in developing my skills in production processes, process optimization, R&D, Quality Control/Quality Assurance, laboratory work, occupational safety, and environmental operations. These interests grew from my industry placement and research on soap formulation and saponification kinetics.',
      paragraphs: [
        'During my placement at SGN PG Cinta Manis, I studied optimization opportunities for the Sugar Dryer and Cooler through on-site data collection, laboratory analysis, and literature reviews of books and scientific journals. This experience helped me understand the importance of relating observational and analytical data to production conditions.',
        'In my research, I developed soap formulations and studied saponification kinetics. I also evaluated product quality against Indonesian National Standards (SNI) using test results and referring to standards issued by the National Standardization Agency of Indonesia (BSN), and processed and analyzed the research data.',
      ],
      education: 'Education', period: '2020–2026', studentWork: 'Student projects',
      campus: 'I contributed to student projects on biogas from tofu wastewater, natural dyes for ecoprint, and a wastewater treatment proposal for whiteleg shrimp farms.',
      languages: 'Indonesian fluent, English proficient, basic Mandarin.',
    },
    work: {
      title: 'Experience and research',
      items: [
        {
          type: 'Industry placement', date: 'Jul–Aug 2023', title: 'Evaluation of Sugar Dryer & Cooler Optimization Potential',
          organization: 'PG SGN Cinta Manis · Ogan Ilir, South Sumatra',
          summary: 'Collected data directly on site and conducted laboratory analysis of sugar sample moisture content. Reviewed opportunities to optimize performance and increase Sugar Dryer & Cooler capacity by evaluating process conditions and reviewing books and scientific journals.',
          tags: ['Field Observation and Data Collection', 'Laboratory Analysis', 'Process Evaluation and Optimization'],
          images: [
            { ...photos.dryer, alt: 'Equipment area at the Cinta Manis sugar mill' },
            { ...photos.lab, alt: 'Testing room at the industry placement site' },
            { ...photos.gm, alt: 'Group photo with the General Manager and team during the placement at PG Cinta Manis' },
          ],
        },
        {
          type: 'Undergraduate research', date: '2022–2024', title: 'Soap formulation & saponification kinetics',
          organization: 'University of Lampung · Bandar Lampung',
          summary: 'Compared formulations, evaluated the quality parameters tested against Indonesian National Standards (SNI), and analyzed reaction kinetics using experimental data.',
          tags: ['Product formulation', 'Quality testing', 'Kinetic analysis'],
          images: [
            { ...photos.experiment, alt: 'Temperature measurement during a soap formulation experiment' },
            { ...photos.weighing, alt: 'Weighing materials during a soap formulation experiment' },
            { ...photos.standard, alt: 'Solid bath soap quality reference — BSN standard SNI 3532:2021' },
          ],
        },
      ],
      publication: {
        type: 'Publication · 2025', title: 'Eco Carbol education and hands-on training',
        description: 'Co-authored a community outreach article about training students to make an eco-enzyme-based cleaning product.',
        detail: 'Jurnal Pengabdian Kepada Masyarakat Sakai Sambayan · 9(3), 209–213',
        image: { ...photos.outreach, alt: 'Participants and the Eco Carbol outreach team with the cleaning products made during the school workshop' },
        revisionLabel: 'Manuscript submitted · in revision',
        revision: 'The Effect of Eco enzyme Addition on the Reaction Rate in the Saponification Process',
        revisionDetail: 'Jurnal Bahan Alam Terbarukan · 2026',
      },
    },
    skills: {
      title: 'Technical skills',
      items: [
        ['workflow', 'Process simulation & design', 'Basic process simulation in Aspen HYSYS and PFD and P&ID drafting in Microsoft Visio.'],
        ['factory', 'Operations evaluation', 'Observation of operating conditions, identification of potential bottlenecks, and capacity improvement reviews.'],
        ['flask', 'Formulation & product testing', 'Soap formulation, moisture analysis, and evaluation of product quality parameters against SNI.'],
        ['chart', 'Data analysis & reporting', 'Experimental data processing, technical calculations in Excel, and technical report writing.'],
        ['shield', 'Safety & environment', 'Foundations of workplace safety and academic work on wastewater treatment.'],
      ],
      teamwork: 'Student organization experience',
      roles: [
        ['HIMATEMIA', 'Supported Aspen HYSYS installation and configuration and moderated the national CHEMINAR webinar.'],
        ['BKKMTKI Region 1', 'Helped coordinate events and maintain relationships between organizations.'],
        ['Birohmah UNILA', 'As study division secretary, helped coordinate activities with a 16-member team.'],
      ],
    },
    credentials: {
      title: 'Training & certificates',
      items: [
        ['FSSC 22000 Version 7.0', 'Makin Ahli', '2026'],
        ['ISO 22000:2018', 'Makin Ahli', '2026'],
        ['HACCP (Hazard Analysis and Critical Control Point)', 'Makin Ahli', '2026'],
        ['GMP (Good Manufacturing Practices)', 'Makin Ahli', '2026'],
        ['General Occupational Safety Training', 'Miners Education · Batch 62', '2026'],
        ['Process Optimization with Aspen HYSYS', 'Kelas Engineer · Mini Bootcamp', '2025'],
        ['Fluentz English Test', 'Fluentz · Test certificate', '2026'],
        ['National CHEMINAR Webinar Moderator', 'HIMATEMIA, University of Lampung', '2021'],
      ],
    },
    contact: {
      title: 'Contact',
      body: 'I’m open to entry-level roles in production, R&D, QA/QC, laboratory work, occupational safety, and environmental operations. I’m willing to relocate anywhere in Indonesia.',
    },
  },
};

export const certificateImage = (index, title) => ({ ...certificates[index], alt: title });
