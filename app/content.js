export const contact = {
  email: 'refiasapitri19@gmail.com',
  linkedin: 'https://www.linkedin.com/in/refia-sapitri',
  cv: '/media/CV_Refia_Sapitri.pdf',
};

const photos = {
  dryer: { file: 'sugar-dryer.webp', width: 1300, height: 975 },
  lab: { file: 'sugar-lab.webp', width: 750, height: 1000 },
  experiment: { file: 'soap-experiment.webp', width: 900, height: 1200 },
  weighing: { file: 'formulation-weighing.webp', width: 750, height: 1000 },
  soap: { file: 'soap-samples.webp', width: 1000, height: 750 },
  outreach: { file: 'eco-carbol.webp', width: 720, height: 540 },
};

const certificates = [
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
      email: 'Kirim email', back: 'Kembali ke atas', prev: 'Foto sebelumnya', next: 'Foto berikutnya',
    },
    hero: {
      role: 'Lulusan Teknik Kimia',
      pitch: 'Dari pengujian di laboratorium hingga evaluasi proses produksi.',
      intro: 'Saya Refia, lulusan Universitas Lampung dengan pengalaman menguji kadar air gula, meneliti formulasi sabun, dan mengolah data eksperimen.',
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
      label: 'Profil',
      title: 'Latar belakang dan minat',
      description: 'Saya tertarik pada proses produksi, R&D, dan pengendalian mutu. Dua pengalaman yang membentuk minat itu adalah kerja praktik di pabrik gula dan penelitian tugas akhir tentang saponifikasi.',
      body: 'Di pabrik, saya belajar menghubungkan data kadar air dengan kondisi operasi. Di laboratorium, saya membandingkan formula sabun dan menggunakan hasil pengujian untuk mengevaluasi mutu produk.',
      education: 'Pendidikan', period: '2020–2026', studentWork: 'Kegiatan kampus',
      campus: 'Berkontribusi pada proyek PKM tentang biogas dari limbah tahu, pewarna alami untuk ecoprint, dan gagasan pengolahan air limbah tambak udang vaname.',
      languages: 'Bahasa Indonesia aktif, bahasa Inggris baik, Mandarin dasar.',
    },
    work: {
      label: 'Pengalaman & riset',
      title: 'Dari pabrik hingga laboratorium',
      description: 'Kerja praktik, tugas akhir, dan publikasi pengabdian masyarakat.',
      items: [
        {
          type: 'Kerja praktik', date: 'Jul–Agu 2023', title: 'Evaluasi Sugar Dryer & Cooler',
          organization: 'PG SGN Cinta Manis · Ogan Ilir, Sumatra Selatan',
          summary: 'Menguji kadar air sampel gula dan mengamati operasi unit pengering dan pendingin. Menelaah peluang peningkatan kapasitas dengan peralatan utama yang ada.',
          tags: ['Observasi proses', 'Analisis kadar air', 'Evaluasi peralatan'],
          images: [
            { ...photos.dryer, alt: 'Area peralatan di pabrik gula Cinta Manis' },
            { ...photos.lab, alt: 'Ruang pengujian di lokasi kerja praktik' },
          ],
        },
        {
          type: 'Penelitian tugas akhir', date: '2022–2024', title: 'Formulasi sabun & kinetika saponifikasi',
          organization: 'Universitas Lampung · Bandar Lampung',
          summary: 'Membandingkan komposisi formula, menilai parameter mutu yang diuji terhadap SNI, dan menganalisis kinetika reaksi dari data eksperimen.',
          tags: ['Formulasi produk', 'Pengujian mutu', 'Analisis kinetika'],
          images: [
            { ...photos.experiment, alt: 'Pengukuran suhu selama eksperimen formulasi sabun' },
            { ...photos.weighing, alt: 'Penimbangan bahan pada eksperimen formulasi sabun' },
            { ...photos.soap, alt: 'Sampel sabun yang disiapkan dalam cetakan' },
          ],
        },
      ],
      publication: {
        type: 'Publikasi · 2025', title: 'Edukasi dan praktik pembuatan Eco Carbol',
        description: 'Menjadi salah satu penulis artikel pengabdian tentang pelatihan pembuatan pembersih berbasis eco enzyme di sekolah.',
        detail: 'Jurnal Pengabdian Kepada Masyarakat Sakai Sambayan · 9(3), 209–213',
        image: { ...photos.outreach, alt: 'Foto bersama peserta dan tim kegiatan edukasi Eco Carbol' },
        revisionLabel: 'Naskah diajukan · dalam revisi',
        revision: 'The Effect of Eco enzyme Addition on the Reaction Rate in the Saponification Process',
        revisionDetail: 'Jurnal Bahan Alam Terbarukan · 2026',
      },
    },
    skills: {
      label: 'Keahlian',
      title: 'Keahlian teknis',
      items: [
        ['workflow', 'Simulasi & desain proses', 'Simulasi dasar dengan Aspen HYSYS dan pembuatan PFD serta P&ID dengan Microsoft Visio.'],
        ['factory', 'Evaluasi operasi', 'Observasi kondisi operasi, penelusuran potensi hambatan produksi, dan kajian peluang peningkatan kapasitas.'],
        ['flask', 'Formulasi & pengujian', 'Formulasi sabun, analisis kadar air, serta evaluasi parameter mutu produk terhadap SNI.'],
        ['chart', 'Analisis data & pelaporan', 'Pengolahan data eksperimen dan perhitungan teknis dengan Excel serta penyusunan laporan.'],
        ['shield', 'K3 & lingkungan', 'Dasar K3 industri, prinsip GMP, dan kajian akademik pengolahan air limbah.'],
      ],
      teamwork: 'Pengalaman organisasi',
      roles: [
        ['HIMATEMIA', 'Mendukung instalasi dan konfigurasi Aspen HYSYS serta menjadi moderator CHEMINAR Nasional.'],
        ['BKKMTKI Daerah 1', 'Mendukung koordinasi kegiatan dan hubungan antarlembaga.'],
        ['Birohmah UNILA', 'Sebagai sekretaris divisi kajian, membantu mengoordinasikan kegiatan bersama 16 anggota.'],
      ],
    },
    credentials: {
      label: 'Sertifikat',
      title: 'Pelatihan & sertifikat',
      items: [
        ['Diklat Ahli K3 Umum', 'Miners Education · Batch 62', '2026'],
        ['Process Optimization with Aspen HYSYS', 'Kelas Engineer · Mini Bootcamp', '2025'],
        ['Fluentz English Test', 'Fluentz · Sertifikat hasil tes', '2026'],
        ['Moderator CHEMINAR Nasional', 'HIMATEMIA Universitas Lampung', '2021'],
      ],
    },
    contact: {
      label: 'Kontak',
      title: 'Mari terhubung.',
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
      email: 'Send an email', back: 'Back to top', prev: 'Previous photo', next: 'Next photo',
    },
    hero: {
      role: 'Chemical Engineering Graduate',
      pitch: 'From lab testing to production process evaluation.',
      intro: 'I’m Refia, a University of Lampung graduate with experience testing sugar moisture content, researching soap formulations, and analyzing experimental data.',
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
      label: 'About',
      title: 'Background and interests',
      description: 'I’m interested in production processes, R&D, and quality control. My placement at a sugar mill and my undergraduate research on saponification helped shape those interests.',
      body: 'At the mill, I learned to relate moisture data to operating conditions. In the lab, I compared soap formulations and used test results to evaluate product quality.',
      education: 'Education', period: '2020–2026', studentWork: 'Student projects',
      campus: 'I contributed to student projects on biogas from tofu wastewater, natural dyes for ecoprint, and a wastewater treatment proposal for whiteleg shrimp farms.',
      languages: 'Indonesian fluent, English proficient, basic Mandarin.',
    },
    work: {
      label: 'Experience & research',
      title: 'From the plant to the lab',
      description: 'Industry placement, undergraduate research, and a community outreach publication.',
      items: [
        {
          type: 'Industry placement', date: 'Jul–Aug 2023', title: 'Sugar Dryer & Cooler evaluation',
          organization: 'PG SGN Cinta Manis · Ogan Ilir, South Sumatra',
          summary: 'Tested the moisture content of sugar samples and observed dryer and cooler operations. Reviewed ways to increase capacity using the main equipment already in place.',
          tags: ['Process observation', 'Moisture analysis', 'Equipment evaluation'],
          images: [
            { ...photos.dryer, alt: 'Equipment area at the Cinta Manis sugar mill' },
            { ...photos.lab, alt: 'Testing room at the industry placement site' },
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
            { ...photos.soap, alt: 'Soap samples prepared in molds' },
          ],
        },
      ],
      publication: {
        type: 'Publication · 2025', title: 'Eco Carbol education and hands-on training',
        description: 'Co-authored a community outreach article about training students to make an eco-enzyme-based cleaning product.',
        detail: 'Jurnal Pengabdian Kepada Masyarakat Sakai Sambayan · 9(3), 209–213',
        image: { ...photos.outreach, alt: 'Participants and the outreach team at the Eco Carbol workshop' },
        revisionLabel: 'Manuscript submitted · in revision',
        revision: 'The Effect of Eco enzyme Addition on the Reaction Rate in the Saponification Process',
        revisionDetail: 'Jurnal Bahan Alam Terbarukan · 2026',
      },
    },
    skills: {
      label: 'Skills',
      title: 'Technical skills',
      items: [
        ['workflow', 'Process simulation & design', 'Basic process simulation in Aspen HYSYS and PFD and P&ID drafting in Microsoft Visio.'],
        ['factory', 'Operations evaluation', 'Observation of operating conditions, identification of potential bottlenecks, and capacity improvement reviews.'],
        ['flask', 'Formulation & product testing', 'Soap formulation, moisture analysis, and evaluation of product quality parameters against SNI.'],
        ['chart', 'Data analysis & reporting', 'Experimental data processing, technical calculations in Excel, and technical report writing.'],
        ['shield', 'Safety & environment', 'Foundations of workplace safety, GMP principles, and academic work on wastewater treatment.'],
      ],
      teamwork: 'Student organization experience',
      roles: [
        ['HIMATEMIA', 'Supported Aspen HYSYS installation and configuration and moderated the national CHEMINAR webinar.'],
        ['BKKMTKI Region 1', 'Helped coordinate events and maintain relationships between organizations.'],
        ['Birohmah UNILA', 'As study division secretary, helped coordinate activities with a 16-member team.'],
      ],
    },
    credentials: {
      label: 'Certificates',
      title: 'Training & certificates',
      items: [
        ['General Occupational Safety Training', 'Miners Education · Batch 62', '2026'],
        ['Process Optimization with Aspen HYSYS', 'Kelas Engineer · Mini Bootcamp', '2025'],
        ['Fluentz English Test', 'Fluentz · Test certificate', '2026'],
        ['National CHEMINAR Webinar Moderator', 'HIMATEMIA, University of Lampung', '2021'],
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Let’s connect.',
      body: 'I’m open to entry-level roles in production, R&D, QA/QC, laboratory work, occupational safety, and environmental operations. I’m willing to relocate anywhere in Indonesia.',
    },
  },
};

export const certificateImage = (index, title) => ({ ...certificates[index], alt: title });
