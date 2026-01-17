import Gallery from "@/components/Gallery/Gallery";

const projects = [
  {
    id: 0,
    slug: "individual-homes",
    title: "Индивидуални Жилища",
    image: "individual/sv_nikola/sv_nikola_main.jpg",
    allProjects: [
      {
        id: 0,
        slug: "saint-nikola",
        title: "Св. Никола - редови жилища",
        description:
          "Редови жилищна сграда с 4 индивидуални жилища. Жилищата са луксозни и за всяко от тях е осигурено по едно паркомясто и индивидуален двор с великолепна югоизточна панорама.",
        description2:
          "Сутерен със склад, котев и гараж и три жилищни етажа с дневен тракт, емпоре, етажна дневна и четири спални. Трите основни спални разполагат с индивидуални тераси с морска гледка. Планоровката е изключително раздвижена с няколко полунива.",
        description3: "Opisanie 3",
        address: "гр. Варна, Св.Никола ",
        year: "2006 - 2009",
        area: "1428 кв.м",
        main: "individual/sv_nikola/sv_nikola_2.jpg",
        second: "individual/sv_nikola/sv_nikola_4.jpg",
        third: "individual/sv_nikola/sv_nikola_3.jpg",
        schema: true,
        schemas: [
          "individual/sv_nikola/schema/sv_nikola_schema_1.jpg",
          "individual/sv_nikola/schema/sv_nikola_schema_2.jpg",
          "individual/sv_nikola/schema/sv_nikola_schema_3.jpg",
        ],
        gallery: false,
      },
      {
        id: 1,
        slug: "oreshak",
        title: "Селска Къща - с. Орешак",
        description:
          "Сградата е част от свързано застрояване със съседния парецел и е с югозападно изложение. Състои от два жилищни етаца етажа и сутерен, който помещава две изби и килер под стълбището.",
        description2:
          "1 етаж- Това е основния жилищен етаж- тук се предвижда да бъдат помещенията от функционална група „ден”- дневната с трапезария и кухня, антре, баня и тоалет и стая за хоби. В близост до стълбището има котелно с обслужващ коридор и складово помещение. В северната част на етажа е разположен гараж за един автомобил на ниво +0.40.",
        description3:
          "2 етаж- Тук ще разположат помещенията от функционална група ”нощ” –четири  спални, три от който се обслужват от обща баня и тоалетна и една спалня със самостоятелна такава. Две спални  имат  индивидуален излаз на балкони с  югозападно и югоизточно изложение.",
        address: "с. Орешак, общ. Аксаково,  обл. Варна",
        year: "2016 - 2017",
        area: "481 кв.м",
        main: "individual/oreshak/oreshak_main.png",
        second: "individual/oreshak/oreshak_main.png",
        third: "individual/oreshak/oreshak_2.png",
        schema: false,
        gallery: false,
      },
      {
        id: 2,
        slug: "benkovski",
        title: "Селска Къща - с. Бенковски",
        description:
          "Жилищна сграда и пристройка на съществуваща работилница. Разположена е на терен с много малка денивелация в северната част на парцела. За всички жилищни помещения е осигурено благоприятно изложение към изток и юг. Новото строителство обхваща двуетажна жилищна сграда и едноетажна пристройка към съществуващата работилница",
        description2:
          "-1 етаж (178.42кв.м.). В него са изградени- дневна с кухня, килер към кухнята, гараж за два автомобила (К-0.40), тоалет за гости, вграден гардероб, спалня със самостоятелен санитарен възел, изба и котелно. Жулищните помещения са нан нивото на градина и имат пряк излаз навън.",
        description3:
          "2 етаж (134.12кв.м.)- една спалня на полуниво над гаража (К+2.40) със самостоятелен санитарен възел, две спални на основното ниво, две бани с тоалет, като едната е към западната спалня, а другата- самостоятелна и сауна. За всяка от спалните е осигурен балкон.",
        address: "с. Бенковски, общ. Аврен, обл. Варна",
        year: "2004 - 2005",
        area: "481 кв.м",
        main: "individual/benkovski/benkovski_main.png",
        second: "individual/benkovski/benkovski_main.png",
        third: "individual/benkovski/benkovski_2.png",
        schema: false,
        gallery: false,
      },
      {
        id: 3,
        slug: "skalata",
        title: "Вила Скалата",
        description:
          "Парцела е с уникална конфигурация. Разположен е на остър завой, със стръмен терен, чудесна морска панорама и голям скален масив в западната част. Затова, обемно- пространственото и композиционното решение са изцяло продиктувани от тези специфични дадености. Скалния масив прониква в сградата, като става основен композиционен елемент при оформянето на интериорните пространства.",
        description2:
          "Скалата се явява вътрешна стена, която започва от сутерена, преминава през дневната на 1 етаж и продължава нагоре към стълбището на 2 и 3 етаж. За да бъде пространството по- цялостно и въздействащо, дневната е интегрирана с другите нива- сутерена и 2 етаж. От друга страна са използвани максимално отворени площи на 1 етаж, като дневната, трапезарията и кухнята са обединени, а парапетите за стълбите са ажурни, от ковано желязо. В непосредствена близост до скалата на 1 и 2 етаж, има кактусариуми помагащи за интегрирането и към интериора.",
        description3:
          "Органичната връзка на сградата с природната среда предопределя използването на естествени материали в изпълнението, както на фасадите, така и на интериорите- каменни облицовка, бяла мазилка, дърво. Тези материали са използвани и за благоустрояването на парцела, за изграждането на ограда, терасиране, за лятна кухня с барбекю и други елементи, подчинени на единен проект.  Интериорните пространства се интегрират с околната среда чрез големите прозорци и витрини.",
        address: "гр. Варна, КК Чайка",
        year: "2003 - 2005",
        area: "464 кв.м",
        main: "individual/skalata/skalata_main.png",
        second: "individual/skalata/skalata_2.png",
        third: "individual/skalata/skalata_3.png",
        schema: true,
        schemas: [
          "individual/skalata/schema/skalata_schema_1.jpg",
          "individual/skalata/schema/skalata_schema_2.jpg",
          "individual/skalata/schema/skalata_schema_3.jpg",
          "individual/skalata/schema/skalata_schema_4.jpg",
        ],
        gallery: false,
      },
      {
        id: 4,
        slug: "selena",
        title: "Вила Селена",
        description:
          "Пространственото и композиционното решение са изцяло продиктувани от специфичните теренни дадености и търсене на доброто изложение и морска панорама. Парцела е издължен в посока изток- запад; разположен между два пътя. Местоположението му- в КК “Чайка” на 250м. от морето, на главния път Варна- Златни пясъци.",
        description2:
          "Сградата е ситуирана в най- високата- северозападна част на имота.  Състои се  се състои от три жилищни етажа и полувкопан сутерен. Сградата е планирана да приюти едно голямо 6-7 членно семейство, с възможност в бъдеще да се отдели отделно домакинство на втори и трети етаж. Затова са предвидени два самостоятелни входа от терасите на тези етажи.",
        description3:
          "Допълнително е предвиден и вход към стълбището, които е по- подходящ за използване през зимата. В обемно отношение, е търсено изявено вертикално членение и разчупване на формите, за да се създаде илюзия за по- голям обем. Покривите и терасите са на различни нива, което осигурява добър изглед към морето от повечето стаи.",
        address: "гр. Варна, КК Чайка",
        year: "2003 - 2004",
        area: "463 кв.м",
        main: "individual/selena/selena_main.png",
        second: "individual/selena/selena_2.png",
        third: "individual/selena/selena_3.png",
        schema: true,
        schemas: [
          "individual/selena/schema/selena_schema_6.jpg",
          "individual/selena/schema/selena_schema_1.jpg",
          "individual/selena/schema/selena_schema_2.jpg",
          "individual/selena/schema/selena_schema_3.jpg",
          "individual/selena/schema/selena_schema_4.jpg",
          "individual/selena/schema/selena_schema_5.jpg",
        ],
        gallery: true,
        photos: [
          "individual/selena/gallery/selena_gallery_1.png",
          "individual/selena/gallery/selena_gallery_2.png",
          "individual/selena/gallery/selena_gallery_3.png",
          "individual/selena/gallery/selena_gallery_4.png",
          "individual/selena/gallery/selena_gallery_5.png",
          "individual/selena/gallery/selena_gallery_6.png",
          "individual/selena/gallery/selena_gallery_7.png",
          "individual/selena/gallery/selena_gallery_8.JPG",
        ],
      },
      {
        id: 5,
        slug: "manastirski-rid",
        title: "Сезонна Вила",
        description:
          "Сградата се състои от два етажа с дневен тракт, четири спални и складово помещение. Обширната тераса и лятната кухня  органично свързват сградата с басейна.  ",
        description2: "Трабва да се сложи нещо",
        description3: "Трабва да се сложи нещо",
        address: "в м-ст Манастирски Рид, гр. Варна",
        year: "2008 - 2009",
        area: "255 кв.м",
        main: "individual/manastirski_rid/manastirski_rid_main.png",
        second: "individual/manastirski_rid/manastirski_rid_2.png",
        third: "individual/manastirski_rid/manastirski_rid_3.png",
        schema: true,
        schemas: [
          "individual/manastirski_rid/schema/manastirski_rid_schema_1.jpg",
          "individual/manastirski_rid/schema/manastirski_rid_schema_2.jpg",
        ],
        gallery: false,
      },
    ],
  },
  {
    id: 1,
    slug: "milti-family",
    title: "Многофамилни Сгради",
    image: "multifamily/panorama_vinica/panorama_vinica_main.png",
    allProjects: [
      {
        id: 6,
        slug: "panorama-vinica",
        title: "Панорама Виница",
        description:
          "Сградата е разположена в живописен район над кв. Виница на стръмен терен с великолепна морска панорама. Поради голямата денивелация сградата има два сутерена, като единия е полувкопан и съдържа апартаменти на нивото на терена със самостоятелни дворове. Тук са раположени и повечето паркоместа в подземен паркинг",
        description2:
          "Приземния етаж включва гаражи по цялато лице към улицата, жилищна част и битово облужване- фитнес, офиси , фризьорски салон, аптека, център за красовта.",
        description3:
          "Типови етажи – на първо и второ надземно ниво са с коридорна планировка, което осигуряваизцяло южно изложение на всички апартаменти – двустайни и тристайни. Мансарден етаж – предвижда разноообразни жилищни единици, сред които ателиета, едностайни и двустайни жилища.",
        address: "кв. Виница, гр. Варна",
        year: "2008 - 2010",
        area: "7183 кв.м",
        main: "multifamily/panorama_vinica/panorama_vinica_main.png",
        second: "multifamily/panorama_vinica/panorama_vinica_2.png",
        third: "multifamily/panorama_vinica/panorama_vinica_3.png",
        schema: false,
        gallery: false,
      },
      {
        id: 7,
        slug: "alen-mak",
        title: "Ваканционна Сграда",
        description:
          "Жилижна сграда на 3 етажа и мансарден етаж с 15 апартамента.",
        description2: "Трябва да сложим",
        description3: "Трябва да сложим",
        address: "гр. Варна, м-ст Ален Мак",
        year: "2006 - 2009",
        area: "1105 кв.м",
        main: "multifamily/alen_mak/alen_mak_3.png",
        second: "multifamily/alen_mak/alen_mak_2.png",
        third: "multifamily/alen_mak/alen_mak_main.png",
        schema: false,
        gallery: false,
      },
      {
        id: 8,
        slug: "victoria-residence",
        title: "Виктория Резидендс",
        description:
          "Многофамилна Жилижна сграда на 4 етажа. С 21 апартамента. Трябва да удължим описанието",
        description2: "Трябва да сложим",
        description3: "Трябва да сложим",
        address: "гр. Варна",
        year: "2007 - 2008",
        area: "2247 кв.м",
        main: "multifamily/victoria_residence/victoria_residence_main.png",
        second: "multifamily/victoria_residence/victoria_residence_2.png",
        third: "multifamily/victoria_residence/victoria_residence_3.png",
        schema: false,
        gallery: false,
      },
      {
        id: 9,
        slug: "kochmar",
        title: "Кочмар - Жилищна сграда",
        description:
          "Описание: Многофамилна Жилижна сграда на 4 етажа. С 25 апартамента и 28 подземни и открити паркоместа. Денивелацията на терена позволява да се обособят три корпуса със самостоятелни входове и различна височина. Всички апартаменти са много добро изложение и панорама към",
        description2: "Трябва да сложим",
        description3: "Трябва да сложим",
        address: "гр. Варна, С.О. Кочмар",
        year: "2007 - 2010",
        area: "1105 кв.м",
        main: "multifamily/kochmar/kochmar_main.png",
        second: "multifamily/kochmar/kochmar_2.png",
        third: "multifamily/kochmar/kochmar_3.png",
        schema: true,
        schemas: [
          "multifamily/kochmar/schema/schema_kochmar_1.png",
          "multifamily/kochmar/schema/schema_kochmar_2.png",
        ],
        gallery: false,
      },
      {
        id: 10,
        slug: "anjela",
        title: "Анжела",
        description:
          "Идеен проект за многофамилна Жилижна сграда на 4 етажа със социални жилища. Приземен етаж с паркинг за 25 автомобила с предвидено пракиране на платформи на 2 и 3 нива и паркинг за велосипеди. Главен вход жилищна част. Офисна част с приемна, офис продажби и мениджър.",
        description2:
          "Типови етажи – първо до трето ниво – съдържат по 7 апартамента с различна планировка и брой спални. Част от тях са в категория социални жилища. Осигурени са две стълбища- основно и евакуационно.",
        description3:
          "Терасен етаж -  общи площи за отдих, летен бар, басейн, джакузи с хидромасажен джет, фитнес и спортна зала.",
        address: "S. Grammercy PL., Los Angeles",
        year: "2022 - 2023",
        area: "1975 кв.м",
        main: "multifamily/anjela/anjela_main.jpg",
        second: "multifamily/anjela/anjela_main.jpg",
        third: "multifamily/anjela/anjela_2.jpg",
        schema: false,
        gallery: false,
      },
      {
        id: 11,
        slug: "jelezkova",
        title: "Железкова",
        description:
          "Сградата има два входа, като единия е изцяло офисен и съдържа 15 офиса. Офисите са с източно и северно изложение. Така за всички жилища остава благоприятно изложение към югоизток и Югоазапад.",
        description2:
          "Жилищната част има самостоятелен вход и стълбище. В нея са изградени 20 апартманета- основно двустайни и тристайни . ",
        description3:
          "Приземния етаж е с по- голяма етажна височина . В него са разположени няколко търговски обекта със складови и битови помещиения и осигурено зареждане от задната част на блока от второстепена улица.",
        address: "ул. Д-р Анастасия Железкова, гр. Варна",
        year: "2010 - 2013",
        area: "4965 кв.м",
        main: "multifamily/jelezkova/jelezkova_main.jpg",
        second: "multifamily/jelezkova/jelezkova_2.jpg",
        third: "multifamily/jelezkova/jelezkova_3.jpg",
        schema: false,
        gallery: true,
        photos: [
          "multifamily/jelezkova/gallery/jelezkova_gallery_1.jpg",
          "multifamily/jelezkova/gallery/jelezkova_gallery_2.jpg",
        ],
      },
    ],
  },
];

export default projects;
