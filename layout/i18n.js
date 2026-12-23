/*
 * Tradução PT/EN da página principal (index.html).
 *
 * Como funciona: cada nó de texto visível cujo conteúdo (com espaços
 * normalizados) aparece no dicionário abaixo é trocado pela tradução em
 * inglês; o texto original é guardado e restaurado exatamente ao voltar
 * para português. Isso cobre também os itens duplicados da linha do tempo
 * e fragmentos separados por <br>, <strong>, <span> etc.
 *
 * Manutenção: se um texto em português for editado no index.html, atualize
 * a chave correspondente aqui — textos sem entrada no dicionário (nomes
 * próprios, tecnologias, datas) permanecem como estão nos dois idiomas.
 * As subpáginas (layout/projetos, layout/servicos, layout/sobre e a árvore
 * de Natal) não são traduzidas por este arquivo.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'portfolio-lang';

    var translations = {
        /* Cabeçalho / carrossel / navegação */
        'Veja o mundo com novos olhos': 'See the world with new eyes',
        'Software acessível, seguro e de alta qualidade': 'Accessible, secure, high-quality software',
        'Para que': 'So that',
        'você...': 'you...',
        'Sobre': 'About',
        'Projetos': 'Projects',
        'Contato': 'Contact',
        'Servicos': 'Services',

        /* Árvore de Natal */
        'Árvore de natal': 'Christmas tree',
        'Crie sua arvore de natal personalizada, do seu jeito, do seu estilo':
            'Create your own personalized Christmas tree, your way, in your style',
        'Monte sua árvore': 'Build your tree',

        /* Sobre / Experiência */
        'Sobre Mim': 'About Me',
        'Atuo como Desenvolvedor Fullstack Jr desde 2024,meu trabalho tem sido focado na criação de soluções eficientes : sistemas web com Django e Flask como sites, sistemas de gestao (estoque, recursos, pessoal), coleta, limpeza de dados para a extracao de informacoes relevantes dentro de dados volumosos e muitas vezes desconexos, para melhorar a tomada de decisao em diversos aspectos. E Machine Learning, um termo tecnico para o desenvolvimento de Inteligencia Artificial, com experiências em TensorFlow e scikit-learn, ferramentas de treinamento e gestao de modelos de IA . Busco aplicar minhas habilidades em soluções práticas e eficientes que possam contribuir com os ideais da sua empresa, com suas necessidades, com o desenvolvimento ágil de software no mundo open source, linux para softwares mais seguros, escalaveis e que, sobretudo contribuam para o crescimento e melhoria daqueles que o usam .':
            'I have worked as a Junior Full-Stack Developer since 2024, focusing on building efficient solutions: web systems with Django and Flask, such as websites and management systems (inventory, resources, staff), as well as data collection and cleaning to extract relevant information from large, often disconnected datasets, improving decision-making in many areas. I also work with Machine Learning — the technical term for developing Artificial Intelligence — with experience in TensorFlow and scikit-learn, tools for training and managing AI models. I aim to apply my skills to practical, efficient solutions that support your company\u2019s goals and needs, through agile software development in the open-source world and Linux, for software that is more secure, scalable and, above all, helps the people who use it grow and improve.',
        'Experiência': 'Experience',
        'Sistemas de gestão com Python e Rust com UI prática e intuitiva:':
            'Management systems with Python and Rust, with a practical, intuitive UI:',
        'Interfaces intuitivas e modernas aliadas a sistemas ágeis e seguros':
            'Intuitive, modern interfaces combined with fast, secure systems',
        'Gestão de diversos recursos': 'Management of all kinds of resources',
        'Segurança e velocidade': 'Security and speed',
        'Prático e intuitivo': 'Practical and intuitive',
        'Cálculos e recursos completos': 'Complete calculations and features',
        'Coleta e limpeza de dados através de web scraping:':
            'Data collection and cleaning through web scraping:',
        'Coleta de dados na web, banco de dados e diversas fontes para decisões técnicas e fundamentadas':
            'Data collection from the web, databases and many other sources for sound, technical decisions',
        'Extração de múltiplas fontes': 'Extraction from multiple sources',
        'Informações assertivas': 'Accurate information',
        'Análise de características': 'Feature analysis',
        'Dados limpos e organizados': 'Clean, organized data',
        'Treinamento e otimização de modelos de IA com scikit-learn e TensorFlow:':
            'Training and optimizing AI models with scikit-learn and TensorFlow:',
        'Desenvolvimento de sistemas inteligentes com dados reais, para soluções reais':
            'Developing intelligent systems with real data, for real solutions',
        'Criação de Datasets': 'Dataset creation',
        'Gestão de dados': 'Data management',
        'Análise de métodos': 'Method analysis',
        'Treinamento e avaliação': 'Training and evaluation',
        'Otimização de hiperparâmetros e redução de dimensionalidade:':
            'Hyperparameter optimization and dimensionality reduction:',
        'Redução de viés e alucinações, otimização de parâmetros e redução de custos':
            'Reducing bias and hallucinations, optimizing parameters and cutting costs',
        'Retrieve-Augmented-Generator (RAG)': 'Retrieval-Augmented Generation (RAG)',
        'Ajuste de parâmetros': 'Parameter tuning',
        'Redução do viés': 'Bias reduction',
        'Validação cruzada': 'Cross-validation',

        /* Linha do tempo (itens duplicados traduzem nas duas cópias) */
        'Comecando pela base : Logica, Variaveis e controle de fluxo':
            'Starting with the basics: logic, variables and flow control',
        'Comecando com Python : Estruturas de dados e fluxo de programas':
            'Starting with Python: data structures and program flow',
        'tipagem e classes em python, IA para desenvolvimento':
            'typing and classes in Python, AI for development',
        'Introducao a IA e Machine Learning': 'Introduction to AI and Machine Learning',
        'Perceptrons e Transformers': 'Perceptrons and Transformers',
        'Aprendizado de maquina': 'Machine learning',
        'Visao Computacional': 'Computer vision',
        'Redes Neurais': 'Neural networks',
        'Arquiteturas de IA': 'AI architectures',
        'Projeto WebIta :': 'WebIta Project:',
        'Sistema para': 'System for',
        'e-commerce de produtos locais': 'local-products e-commerce',
        'Arquitetura': 'Architecture',
        'Modularidade': 'Modularity',
        'Visao Computacional com YOLO': 'Computer vision with YOLO',
        'Bootcamp : Machine Learning Treaning': 'Bootcamp: Machine Learning Training',
        'Projeto STRIDE :': 'STRIDE Project:',
        'vulnerabilidades': 'vulnerabilities',
        'em sistemas web': 'in web systems',
        'Projeto YOLO :': 'YOLO Project:',
        'Reconhecimento': 'Facial recognition',
        'facial e identificao': 'and identification',
        'Identificacao': 'Identification',
        'Avaliacao': 'Evaluation',
        'Classificao': 'Classification',
        'Freelancer : 99 Freelas': 'Freelancer: 99Freelas',
        'Desenvolvedor, servicos de qualidade e acessiveis':
            'Developer, quality and affordable services',
        'BootCamp :': 'Bootcamp:',
        'Imagens': 'Images',
        'Projeto :': 'Project:',
        'Enviroment': 'Environment',
        'Curso : Redes Neurais e Perceptrons': 'Course: Neural Networks and Perceptrons',
        "Arquiteturas de RNN's": 'RNN architectures',
        'Redes do tipo Adaline e Madaline': 'Adaline and Madaline networks',
        'Projeto : DaillyFlix': 'Project: DaillyFlix',
        'Anotacoes pessoais no estilo da netflix': 'Personal notes in Netflix style',
        'Projeto : BoiAPI': 'Project: BoiAPI',
        'Dados nacionais do mercado de Bovinocultura':
            'Nationwide data on the cattle market',
        'Freelancer : GetNinjas': 'Freelancer: GetNinjas',
        "DRF : API's de alto desempenho": 'DRF: high-performance APIs',
        'Iced : Rust Interfaces dinamicas com Rust': 'Iced: dynamic interfaces with Rust',

        /* Habilidades / Educação */
        'Habilidades': 'Skills',
        'Educação': 'Education',
        'Perceptrons - Aprenda mais MEC': 'Perceptrons - Aprenda Mais (MEC)',

        /* Serviços */
        'Meus Servicos': 'My Services',
        'Nesta secao você podera saber mais sobre os servico prestados, como posso atender suas necessidades e regras do seu negocio, estes sao os meus servicos que podem transformar de forma agil e inteligente a sua empresa, sua rotina, trazer eficiencia e praticidade no cotidiano de um empreendedor, Nesta secao estao detalhados de forma breve os servicos oferecidos e como cada, pode impactar na sua rotina, para saber mais clique no botao logo abaixo .':
            'In this section you can learn more about the services I offer, how I can meet your needs and your business rules. These services can transform your company and your routine in an agile, intelligent way, bringing efficiency and practicality to an entrepreneur\u2019s day-to-day. Here you will find a brief description of each service and how it can impact your routine; to learn more, click the button below.',
        'Desenvolvimento de Sites': 'Website Development',
        'Desenvolvimento, teste e implementacao de sites altamente personalizaveis e eficientes abrangendo todas as suas necessidades e sua imaginacao, com software seguro e confiavel o sucesso e o proximo passo':
            'Development, testing and deployment of highly customizable, efficient websites covering all your needs and your imagination — with secure, reliable software, success is the next step',
        'Construcao de Banco De Dados': 'Database Design & Build',
        'Desenvolvimento de estruturas robustas de banco de dados, seguras e escalaveis para performance nos diferentes cenarios de uso,':
            'Development of robust, secure and scalable database structures, built for performance across different usage scenarios,',
        'altamente personalizavel, de acordo com sua necessidade e orcamentos vc tera um sistema robusto e seguro':
            'highly customizable to your needs and budget, so you get a robust, secure system',
        "Desenvolvimento de API's": 'API Development',
        "Todo software ou sistema precisa se comunicar, construo API's personalizadas para suas necessidades, rapidas seguras e intuitivas , conectando os dados aonde estejam com quem toma as decisoes e faz acontecer .":
            'Every software or system needs to communicate. I build custom APIs for your needs — fast, secure and intuitive — connecting data, wherever it is, with the people who make decisions and make things happen.',
        'Coleta de dados e limpeza': 'Data Collection & Cleaning',
        'Saber as informacoes corretas e tudo, Crio sistemas que coletam as informacoes relevantes e necessarias para sua tomada de decisao, de forma clara, etica e responsavel para que vc possa ter em suas maos as mais robustas informacoes para sua tomada de decisao .':
            'Having the right information is everything. I build systems that collect the relevant information you need for decision-making, in a clear, ethical and responsible way, so you have the most solid information at hand to decide.',
        'Software Personalizado': 'Custom Software',
        'Aqui vc podera descrever suas necessidades, sua situacao para a criacao e implementacao de um software proprio exclusivo para sua necessidade .':
            'Here you can describe your needs and your situation, so we can create and deploy software built exclusively for you.',

        /* Projetos */
        'Meus Projetos': 'My Projects',
        'Nesta secao apresento brevemente meus projetos principais alguns com maior complexidade e outros ainda em fase mais inicial, esta secao apresenta breves detalhes e o conceito principal de cada um, para maiores detalhes basta clicar em "detalhes" que vc podera encontrar detalhes tecnicos e escolhas de design e podera contribuir .':
            'In this section I briefly present my main projects — some more complex, others still at an early stage. You will find a short overview and the core concept of each one; for more, just click "details" to see technical details and design choices, and to contribute.',
        'Uma API desenvolvida Django Rest Framework ,a api fornece os dados referentes aos valores da arroba do boi e animais semelhantes como vaca, novillhas e garrotes ,tendo como objetivo o acesso facil e confiavel a dados para sistemas do agronegocio .':
            'An API built with Django REST Framework that provides data on cattle prices (per arroba) for steers and similar animals such as cows, heifers and young bulls, aiming to give agribusiness systems easy, reliable access to this data.',
        'Um sistema para a avaliacao de vulnerabilidades de codigos no modelo STRIDE com a API do gemini .':
            'A system for assessing code vulnerabilities using the STRIDE model with the Gemini API.',
        'Docker enviroment Jupyter': 'Docker Jupyter Environment',
        'Um ambiente python Jupyter preparado para desenvolvimento e teste com Scikit-learn .':
            'A Jupyter Python environment ready for development and testing with scikit-learn.',
        'Ml - Recomendation': 'ML - Recommendation',
        'Um projeto de recomendacao de imagens similares desenvolvido com python e Scikit-learn .':
            'A similar-image recommendation project built with Python and scikit-learn.',
        'Um diario web no estilo da netflix para o upload e organizacao de fotos e videos (momentos) pessoais em um formato similar a uma serie ou filme para uma experiencia confortavel e alegre com personalizacao total de conteudo':
            'A Netflix-style web journal for uploading and organizing personal photos and videos (moments) in a format similar to a series or movie, for a comfortable, enjoyable experience with full content customization',
        'Um projeto de transferencia de aprendizado ,utilizando o conhecimento adquirido de um modelo pre treinado, e adicionando novas camadas .':
            'A transfer-learning project that reuses the knowledge of a pre-trained model and adds new layers on top.',

        /* Contatos */
        'Contatos': 'Contact',
        'Nesta secao disponibilizo meus contatos, atttraves destes você podera conversar sobre meus servicos, tecnologias, curiosidades do mundo tech, como contribuir, conhecer meus trabalhos e entrar em contato para solicitar um orcamento personalizado para suas necessidades .':
            'In this section you will find my contact details. Through them you can talk about my services, technologies and curiosities from the tech world, learn how to contribute, get to know my work, and request a personalized quote for your needs.',
        'Online para Freelas': 'Online for freelance work',
        '"Novo Projeto"': '"New Project"',
        'Enviar Email': 'Send Email',
        'Tem alguma necessidade ?': 'Have a need?',
        'automatizar processos ?': 'Automate processes?',
        'Networking e discussões sobre o mundo tech.': 'Networking and discussions about the tech world.',
        'Conectar →': 'Connect →',
        'Sinta-se livre para contribuir ou fazer um fork.': 'Feel free to contribute or fork.',
        'Acesse o repositório': 'Open the repository',
        'Abra um Pull Request': 'Open a Pull Request',
        'Seja claro nos commits': 'Be clear in your commits',
        'Ver GitHub': 'View GitHub',
        'Disponibilidade': 'Availability',
        'Atuando em Minas Gerais para vagas': 'Based in Minas Gerais for',
        'Presenciais': 'on-site roles',
        'e disponível para todo o Brasil em regime': 'and available across Brazil for',
        'Home Office': 'remote work',
        '(PJ) e Freelancer para software personalizado.':
            '(as a contractor) and freelance custom software.',
        'Refatoração': 'Refactoring',
        'Microserviços': 'Microservices',
        'Software personalizado': 'Custom software',
        'implementacao': 'deployment',

        /* Rodapé */
        '© 2026 Vinycius Assis Fonseca. Todos os direitos reservados.':
            '© 2026 Vinycius Assis Fonseca. All rights reserved.'
    };

    /* <title> e metas (description / Open Graph) por idioma */
    var meta = {
        pt: {
            title: 'Vinycius Assis | Desenvolvedor | Solucoes para sua empresa',
            description: 'Soluções em sites profissionais, Automação de processos, Coleta de dados para pequenas e médias empresas',
            ogTitle: 'Vinycius Assis | Desenvolvedor | Soluções para sua empresa',
            ogDescription: 'Sites profissionais, Automação de processos, Coleta de dados para pequenas e médias empresas',
            mailSubject: 'Gostaria de conhecer melhor seus projetos',
            mailBody: 'Olá, gostaria de saber...'
        },
        en: {
            title: 'Vinycius Assis | Developer | Solutions for your business',
            description: 'Professional websites, process automation and data collection for small and medium-sized businesses',
            ogTitle: 'Vinycius Assis | Developer | Solutions for your business',
            ogDescription: 'Professional websites, process automation and data collection for small and medium-sized businesses',
            mailSubject: 'I would like to learn more about your projects',
            mailBody: 'Hello, I would like to know more...'
        }
    };

    function normalize(text) {
        return text.replace(/\s+/g, ' ').trim();
    }

    /* Guarda o valor original de cada nó traduzido para restaurar exato. */
    var originals = new WeakMap();
    var textNodes = [];

    function collectTextNodes() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                var parent = node.parentNode;
                if (!parent) return NodeFilter.FILTER_REJECT;
                var tag = parent.nodeName;
                if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
                if (parent.closest && parent.closest('.lang-toggle')) return NodeFilter.FILTER_REJECT;
                return normalize(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        var node;
        while ((node = walker.nextNode())) textNodes.push(node);
    }

    function applyToTextNodes(lang) {
        textNodes.forEach(function (node) {
            if (!originals.has(node)) originals.set(node, node.nodeValue);
            var original = originals.get(node);
            if (lang === 'en') {
                var key = normalize(original);
                if (Object.prototype.hasOwnProperty.call(translations, key)) {
                    var leading = original.match(/^\s*/)[0];
                    var trailing = original.match(/\s*$/)[0];
                    node.nodeValue = leading + translations[key] + trailing;
                }
            } else {
                node.nodeValue = original;
            }
        });
    }

    function setMeta(selector, value) {
        var el = document.querySelector(selector);
        if (el) el.setAttribute('content', value);
    }

    function applyMeta(lang) {
        var m = meta[lang];
        document.title = m.title;
        setMeta('meta[name="description"]', m.description);
        setMeta('meta[property="og:title"]', m.ogTitle);
        setMeta('meta[property="og:description"]', m.ogDescription);
        var mail = document.querySelector('a[href^="mailto:"]');
        if (mail) {
            if (!mail.dataset.originalHref) mail.dataset.originalHref = mail.getAttribute('href');
            mail.setAttribute('href', lang === 'pt' ? mail.dataset.originalHref :
                'mailto:vinyciusassisfonseca@gmail.com?subject=' +
                encodeURIComponent(m.mailSubject) + '&body=' + encodeURIComponent(m.mailBody));
        }
    }

    var current = 'pt';

    function applyLanguage(lang, save) {
        current = lang === 'en' ? 'en' : 'pt';
        document.documentElement.lang = current === 'en' ? 'en' : 'pt-BR';
        applyToTextNodes(current);
        applyMeta(current);
        var group = document.querySelector('.lang-toggle');
        if (group) {
            group.setAttribute('aria-label', current === 'en' ? 'Language' : 'Idioma');
            group.querySelectorAll('button[data-lang]').forEach(function (btn) {
                btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === current));
            });
        }
        if (save) {
            try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* sem persistência */ }
        }
    }

    function init() {
        collectTextNodes();
        var saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignora */ }
        applyLanguage(saved === 'en' ? 'en' : 'pt', false);

        var group = document.querySelector('.lang-toggle');
        if (group) {
            group.addEventListener('click', function (event) {
                var btn = event.target.closest('button[data-lang]');
                if (btn) applyLanguage(btn.getAttribute('data-lang'), true);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
