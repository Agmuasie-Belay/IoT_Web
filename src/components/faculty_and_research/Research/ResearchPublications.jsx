import { useParams } from "react-router-dom";
import projectImage from "../../../assets/project.png";

export default function ResearchPublications() {
  const { departmentSlug } = useParams();

  const publications = {
    "Publication": [
      "Kibret, A.T., Alemu, B.S. and Yimer, A.K., 2024. Comparative Analysis of Single versus Multi-IRS-Assisted Multi-User for Wireless Communication Systems.",

      "Abdurahman, H.S. and Yimer, A.K., 2024, November. Barriers and Challenges in Clinical Application of Machine Learning Algorithms. In 2024 International Conference on Information and Communication Technology for Development for Africa (ICT4DA) (pp. 96-101). IEEE.",

      "Tanashu, M., Tadiwos, T., Kassaw, A., Admasu, S., Ezra, N., Long, T., Allen, L., Tennyson, E.M., Stranks, S. and Yetayew, T., 2024. Design and Analysis of Low-Cost and Efficient SEPIC Converter for Affordable Solar Water Pump in Ethiopia. International Journal of Engineering Research in Africa, 72, pp.47-69.",

      "Singla, C., Singh, S., Sharma, P., Mittal, N. and Gared, F., 2024. Emotion recognition for human–computer interaction using high-level descriptors. Scientific Reports, 14(1), p.12122.",

      "Thakur, G., Pal, A., Mittal, N., Yajid, M.S.A. and Gared, F., 2024. A significant exploration on meta-heuristic based approaches for optimization in the waste management route problems. Scientific Reports, 14(1), p.14853.",

      "Mengistu, F.G. and Yihunie, H.D., 2024. Performance analysis of path selection routing protocol for UVANET based on geographical multicast routing algorithm. Cogent Engineering, 11(1), p.2311526.",

      "Uthirasamy, R., Kumar, S.V., Ananth, C., David, S., Aggarwal, S., Ansar, S.A., Mittal, N., Gupta, L. and Gared, F., 2024. Design of modified reference phase modulation based boost chopper fed fifteen level stepped DC link hybrid converter. Scientific Reports, 14(1), p.2706.",

      "Singh, S., Singh, U., Mittal, N. and Gared, F., 2024. A self-adaptive attraction and repulsion-based naked mole-rat algorithm for energy-efficient mobile wireless sensor networks. Scientific Reports, 14(1), p.1040.",

      "Singla, P., Boora, S., Singhal, P., Mittal, N., Mittal, V. and Gared, F., 2024. Design and simulation of 4 kW solar power-based hybrid EV charging station. Scientific Reports, 14(1), p.7336.",

      "Ayalew, L.G. and Asmare, F.M., 2024. Design and Optimization of Wideband Rectangular-Framed Pi-Shaped mmWave Antenna Array for 5G Applications. International Journal of Antennas and Propagation, 2024(1), p.4914587.",
    ],

    "2023": [
      'Helawe Behailu Erdaw; Yesuneh Getachew Taye; Dereje Teferi Lemma. "A Real-Time Obstacle Detection and Classification System For Assisting Blind and Visually Impaired People Based On Yolo Model", 2023 International Conference on Information and Communication Technology for Development for Africa (ICT4DA). DOI: 10.1109/ICT4DA59526.2023.10302240',

      'Belayneh Teshome Kebie; Mekuanint Agegnehu Bitew; Yesuneh Getachew Taye. "Performance Analysis of SDN with a Hybrid Data Plane of MPLS and SDN", 2023 International Conference on Information and Communication Technology for Development of Africa (ICT4D). DOI: 10.1109/ICT4DA59526.2023.10302237',
    ],

    "2022": [
      "Mengistu, T.M., Habtie, A.B., Mengistu, F.G. (2022). Design and Development of an Autonomous Smart Stick Framework for Assisting Visually Impaired People. In: Berihun, M.L. (eds) Advances of Science and Technology. ICAST 2021. vol 411. Springer. https://doi.org/10.1007/978-3-030-93709-6_40",

      'Ravi Mohan Sharma, Chaitanya P. Agrawal, Vinod Kumar, Adugna Necho Mulatu, "CFSBFDroid: Android Malware Detection Using CFS + Best First Search-Based Feature Selection", Mobile Information Systems, vol. 2022, Article ID 6425583, 15 pages, 2022. https://doi.org/10.1155/2022/6425583',

      'Biniam Behailu Adefris; Ayalew Belay Habtie; Yesuneh Getachew Taye. "Automatic Code Generation From Low Fidelity Graphical User Interface Sketches Using Deep Learning", 2022 International Conference on Information and Communication Technology for Development for Africa (ICT4DA). DOI: 10.1109/ICT4DA56482.2022.9971204.',

      'Asaminew Gizaw, Tegegn Kebebaw. "Water Bottle Defect Detection System Using Convolutional Neural Network", 2022 International Conference on Information and Communication Technology for Development for Africa (ICT4DA). DOI: 10.1109/ICT4DA56482.2022.9971271.',
    ],

    "2021": [
      "Tewodros Gera Workineh, Biniyam Zemene Taye, Abraham Hizikiel Nebey & Elias Mandefro Getie. PI-like fuzzy-based synchronous SEPIC converter control for PV-fed small scale irrigation DC pump. Cogent Engineering, vol. 8, 2021.",

      "Tewodros Gera Workineh, Biniyam Zemene Taye, Abraham Hizikiel Nebey. Design and performance Analysis of 125MW Floating photovoltaic power plant in Ethiopia: Metema Vs Lake Tana. ICAST Conference, vol. 9, 2021.",

      "Gera, Tewodros; Yetayew, Tefera T. Efficiency Analysis of a Solar Photovoltaic DC and Existing AC Distribution System for Bahirdar University Data Center. ICAST Conference, vol. 9, 2021.",

      'Fikreselam Gared and Gizachew Worku. "Performance Analysis of Joint Transmit Antenna Selection and User Scheduling for Massive MIMO Systems." Cogent Engineering, 2021.',

      'Channamallikarjuna M., Fikreselam G., and Lijaddis G. "Automatic Plant Leaf Disease Detection and Auto-Medicine." Springer Nature Switzerland AG, 2021.',

      'Fikreselam G. and Yoseph B. "Performance Analysis of Hybrid Beamforming Techniques in Large Multiuser MIMO Systems." In International Conference on Advances of Science and Technology, Springer, 2021.',

      'Hagos T., Tesfahunegn M., Million M., and Fikreselam G. "OCR System for The Recognition of Ethiopic Real-Life Documents." In International Conference on Advances of Science and Technology, Springer, 2021.',

      'Tsegaye Menber and Pushparaghavan Annamalai. "Performance Evaluation and Comparison of Optical Amplifiers in Non-Linear Effects for WDM Long-Haul Transmission System." ICAIAA 2021, March 27-28, 2021. Paper ID 292.',

      "G. T. Ayele, M. T. Mabrouk, P. Haurant, B. Laumert, and B. Lacarrière. Optimal heat and electric power flows in the presence of intermittent renewable source, heat storage and variable grid electricity tariff. Energy Conversion and Management, vol. 243, p. 114430, Sep. 2021. doi: 10.1016/j.enconman.2021.114430.",

      "G. T. Ayele, M. T. Mabrouk, P. Haurant, B. Laumert, B. Lacarrière, and M. Santarelli. Electrified district heating networks: a thermo-economic optimisation based on exergy and energy analyses. International Journal of Exergy, vol. 35, no. 1, pp. 100–131, Jan. 2021. doi: 10.1504/IJEX.2021.115088.",

      'Tegegn Kebebaw; Esubalew Alemneh; Muluken Azage; Eyava Misgan; Dabere Nigatu; Enyew Abate. "Development and Heuristic-based Usability Evaluation of an e-partograph." 2021 International Conference on Information and Communication Technology for Development for Africa (ICT4DA). DOI: 10.1109/ICT4DA53266.2021.9672245.',

      "Beza, T.M; Wu, C.-H.; Kuo, C.-C. Optimal Sizing and Techno-Economic Analysis of Mini-grid Hybrid Renewable Energy System for Tourist Destination Islands of Lake Tana, Ethiopia. Applied Sciences, 2021, 11, 7085. https://doi.org/10.3390/app11157085",
    ],

    "2020": [
      "Elias Mandefro Getie; Belachew Bantyirga Gessesse; Tewodros Gera Workneh. Photovoltaic Generation Integration with Radial Feeders Using GA and GIS. International Journal of Photon Energy, vol. 7, 2020.",

      "Biniyam Zemene Taye, Abraham Hizkiel Nebey & Tewodros Gera Workineh. Design of floating solar PV system for typical household on Debre Mariam Island. Cogent Engineering, 2020.",

      "Gera, Tewodros; Egziabher, Assefa G.; Yetayew, Tefera T. Modeling and Analysis of Three-phase Inverter for Induction Motor Drive for three-wheel Electric Vehicle Application. ICAST Conference, vol. 8, 2020.",

      "Biniyam Zemene Taye, Tewodros Gera Workineh, Abraham Hizikiel Nebey & Habtemariam Aberie Kefale. Rural electrification planning using Geographic Information System (GIS). Cogent Engineering, vol. 7, 2020.",

      "Yetayew, Tefera T.; Gera, Tewodros. A comprehensive review and evaluation of classical MPPT techniques for a photovoltaic system. ICAST Conference, vol. 8, 2020.",

      'Muluneh, Solomon, and Fikreselam Gared. "Performance comparison of inverted L and F-shape dual-band microstrip antenna." Journal of EEA, 38.1 (2020): 65-74.',

      'Fikreselam Gared and Girma Gebeyehu. "Impulsive Noise Mitigation Using Hybrid Nonlinear Preprocessor and Turbo Code in OFDMPLC system." In International Conference on Advances of Science and Technology, Springer, 2020.',

      "Beza, T.M; Huang, Y.-C.; Kuo, C.-C. A Hybrid Optimization Approach for Power Loss Reduction and DG Penetration Level Increment in Electrical Distribution Network. Energies 2020, 13, 6008. doi: 10.3390/en13226008.",

      "C-T. Tsai, E.M. Ocampo, T.M. Beza, and C-C. Kuo. Techno-economic and Sizing Analysis of Battery Energy Storage system for Behind-the-Meter Application. IEEE Access, vol. 8, pp. 203734–203746, 2020. DOI: 10.1109/ACCESS.2020.3036660.",

      "C-T. Tsai, T.M. Beza, E.M. Molla, and C-C. Kuo. Analysis and Sizing of Mini-Grid Hybrid Renewable Energy System for Islands. IEEE Access, vol. 8, pp. 70013–70029, 2020. DOI: 10.1109/ACCESS.2020.2983172.",

      "Tsai, C.-T.; Beza, T.M; Wu, W.-B.; Kuo, C.-C. Optimal Configuration with Capacity Analysis of a Hybrid Renewable Energy and Storage System for an Island Application. Energies 2020, 13, 8. doi: 10.3390/en13010008.",
    ],

    "2019": [
      'Alemayehu, Bekele, and Fikreselam Gared. "Intercell interference modeling and analysis in long term evolution (LTE)." Ethiopian Journal of Science and Technology, 12.2 (2019): 107-123.',

      'Gashaw Mihretu, Pushparaghavan Annamalai and N. Malmurugan. "Planning, Designing and Performance Evaluation of Micro Wave Link Case Study from Wegeda to Nefas Mewucha." 7th International Conference on Advancement in Science and Technology - ICAST2019.',

      'Pushparghavan Annamalai, Fekadu Mihert, Solomon Lule, Mesfin Mulu and Malmurugan Nagrajan. "Inter and Intra-Cluster Networks Signal Coverage Impact and Its Importance for Migration of 3G to 4G Network Among Tourism Lake Tana in Bahir Dar - Ethiopia." WCISE 2019, December 2019.',

      'Ali Mohammed, and Fikreselam Gared. "Energy optimization of the wireless sensor network using neuro-fuzzy algorithms." Ethiopian Journal of Science and Technology, 12.2 (2019): 167-183.',

      'A.R. Palanisamy, G.M. Tamilselvan and A. Pushparaghavan. "Design of High Speed 10Gb/s Wired /FSO Systems for Local Area Communication Networks for Maximum Reach." Journal of Photonic Network Communications, Volume No.38, Issue 2, pp. 206-218, October 2019.',

      "G. T. Ayele, M. T. Mabrouk, P. Haurant, B. Laumert, and B. Lacarrière. Optimal placement and sizing of heat pumps and heat only boilers in a coupled electricity and heating networks. Energy, vol. 182, pp. 122–134, Sep. 2019. doi: 10.1016/j.energy.2019.06.018.",

      "G. T. Ayele, M. T. Mabrouk, P. Haurant, B. Laumert, B. Lacarrière, and M. Santarelli. Exergy analysis and thermo-economic optimization of a district heating network with solar-photovoltaic and heat pumps. Proceedings of ECOS 2019, Wrocław, Poland, Jun. 2019, pp. 1947–1959.",

      'Gashaw Mihretu, Pushparaghavan Annamalai, and N. Malmurugan. "Planning, Designing and Performance Evaluation of Micro Wave Link Case Study from Wegeda to Nefas Mewucha, South Gondar Ethiopia." International Conference on Advanced of Science and Technology, pp. 337-354, Springer, Cham, 2019.',
    ],

    "2018": [
      'Birhanu, Hiwot, Yihenew Wondie, and Fikreselam Gared. "Spectrum Sensing Using Adaptive Threshold Based Energy Detection for LTE Systems." In International Conference on Advances of Science and Technology, pp. 473-491. Springer, 2018.',

      "Ahunim Abebe, A. Pushparaghavan and Edmealem Gedefaye. A Study on Optimal Design Feasibility of Microgrid Power System for Rural Electrification: Amhara Region in Ethiopia. Asian Journal of Electrical Sciences, Vol. 7, No. 2, 2018, pp. 115-119.",

      "G. T. Ayele, P. Haurant, B. Laumert, and B. Lacarrière. An extended energy hub approach for load flow analysis of highly coupled district energy networks: Illustration with electricity and heating. Applied Energy, vol. 212, pp. 850–867, Feb. 2018. doi: 10.1016/j.apenergy.2017.12.090.",

      "G. T. Ayele, M. T. Mabrouk, P. Haurant, B. Laumert, and B. Lacarrière. Pseudo-dynamic simulation on a district energy system made of coupling technologies. ECOS 2018, Guimarães, Portugal, June 17-22, 2018.",

      'C. Mattihalli, E. Gedefaye, F. Endalamaw, A. Necho. "Plant leaf diseases detection and auto-medicine." Internet of Things, Volumes 1–2, 2018, Pages 67-73, ISSN 2542-6605. https://doi.org/10.1016/j.iot.2018.08.007',

      'C. Mattihalli, E. Gedefaye, F. Endalamaw and A. Necho. "Real Time Automation of Agriculture Land, by automatically Detecting Plant Leaf Diseases and Auto Medicine." 2018 32nd International Conference on Advanced Information Networking and Applications Workshops (WAINA), Krakow, 2018, pp. 325-330. DOI: 10.1109/WAINA.2018.00106',
    ],

    "2017": [
      "M. A. Mulatu, L.-C. Chang, Y. S. Han, F. G. Mengistu, and D.-F. Tseng. Threshold-Based Cooperative Communication of Energy Harvesting Active Networked Tags, Int. J. Ad Hoc and Ubiquitous Computing, Vol.24, No. 4, 2017.",
    ],

    "2016": [
      "Fikreselam Gared, Mohammed Abdo. Performance Comparison of the Standard Transmitter Energy Detector and an Enhanced Energy Detector Techniques. International Journal of Networks and Communications, 6(3): 39-48, DOI: 10.5923/j.ijnc.20160603.01, 2016.",
    ],

    "2015": [
      'A. Pushparaghavan, Sultan Feisso, Temesgen Bailie, Aneteneh Assefa, G.M. Tamil Selvan, and A.R. Palanisamy. "A Novel DBA Scheme on 60 km Downstream Link Power Performance Analysis Using EDFA for the Migration of 10 Gbps to 20 Gbps GPON Architecture." International Journal of Applied Engineering Research (IJAER), Volume 10, No.92, 2015.',

      'A. Pushparaghavan, Sultan Feisso, Temesgen Bailie, G.M. Tamil Selvan and A. R. Palanisamy. "Poisson Process Queuing Model based Non-Burst and Burst Mode Performance Analysis for 10 Gbps GPON Architecture." Seventh International Conference on Advanced Computing (ICoAC-2015), IEEE Madras Section, December 15-17, 2015.',

      'John Justin Thangaraj, A. Pushparaghavan and A. Rengarajan. "Relative Velocity Based Stable Path routing in Mobile Ad-Hoc Networks (MANET)." Journal of Advances in Natural and Applied Sciences (IANAS) AENSI Journals, Vol.9(16), pp.66-73, December 2015.',
    ],

    "2014": [
      "F. G. Mengistu, D.-F. Tseng, Y. S. Han, M. A. Mulatu, and L.-C. Chang. A Robust Decoding Scheme for Convolutionally Coded Transmission Through a Markov Gaussian Channel. IEEE Transactions on Vehicular Technology, 4 pp. 4344-4356, November 2014.",

      "D.-F. Tseng, F. G. Mengistu, Y. S. Han, M. A. Mulatu, L.-C. Chang, and T.-R. Tsai. Robust Turbo Decoding in a Markov Gaussian Channel. IEEE Wireless Communications Letters, pp. 633-636, December 2014.",
    ],

    "2012": [
      "G. Bekele and G. Tadesse. Feasibility study of small Hydro/PV/Wind hybrid system for off-grid rural electrification in Ethiopia. Applied Energy, vol. 97, pp. 5–15, Sep. 2012.",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          HERO / TOP IMAGE
      ====================================================== */}
      <section className="relative h-[300px] w-full overflow-hidden md:h-[400px]">

        {/* Replace this image with your own publication image */}
        <img
            src={projectImage}
            alt="Projects"
            className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Title on image */}
        <div className="relative z-10 flex h-full items-center justify-center px-4 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Research and Publications
          </h1>
        </div>

      </section>


      {/* =====================================================
          PUBLICATIONS
      ====================================================== */}
      <main className="mx-auto max-w-6xl px-4 py-12">

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-10">

          {/* Main heading */}
          <div className="mb-10 border-b border-slate-200 pb-5">
            <h2 className="text-3xl font-bold text-slate-800">
              Publications
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Research publications and scholarly works of the department.
            </p>
          </div>


          {/* =================================================
              YEAR SECTIONS
          ================================================== */}
          <div className="space-y-12">

            {Object.entries(publications).map(
              ([year, items]) => (
                <section key={year}>

                  {/* Year */}
                  <div className="mb-6 flex items-center gap-4">

                    <div className="flex h-12 w-20 items-center justify-center rounded-lg bg-cyan-700 text-lg font-bold text-white">
                      {year}
                    </div>

                    <div className="h-px flex-1 bg-slate-200" />

                  </div>


                  {/* Publication list */}
                  <ol className="space-y-5">

                    {items.map((publication, index) => (
                      <li
                        key={index}
                        className="flex gap-4 rounded-lg border border-slate-100 bg-slate-50 p-5 transition hover:border-cyan-200 hover:bg-cyan-50"
                      >

                        {/* Number */}
                        <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-slate-800 px-2 text-sm font-bold text-white">
                          {index + 1}
                        </span>

                        {/* Publication */}
                        <p className="text-sm leading-7 text-slate-700 md:text-base">
                          {publication}
                        </p>

                      </li>
                    ))}

                  </ol>

                </section>
              )
            )}

          </div>

        </div>

      </main>

    </div>
  );
}