import { InlineCode } from "@/once-ui/components";

const person = {
    firstName: 'Instituto Cultural',
    lastName:  'Black Spin',
    get name() {
        return `${this.firstName} ${this.lastName}`;
    },
    role:      '',
    avatar:    '/images/profile.webp',
    location:  'Instituto Cultural Black Spin',        // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
    location2:  'America/Sao_Paulo',        // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
    seo_des: 'Organização dedicada à promoção, valorização e difusão da cultura em suas diversas formas. Com o compromisso de enriquecer a vida da comunidade, o instituto atua como um ponto de encontro para artistas, criadores e público, oferecendo uma ampla variedade de eventos culturais, como exposições de arte, apresentações musicais, espetáculos teatrais, oficinas e palestras.  Nossa missão é fomentar a criatividade, incentivar o diálogo intercultural e democratizar o acesso às manifestações artísticas, tornando a cultura acessível a todos. Por meio de parcerias estratégicas com artistas, instituições educacionais e organizações sociais, buscamos inspirar e conectar pessoas, celebrando a riqueza cultural de nossa sociedade.',
    languages: []  // optional: Leave the array empty if you don't want to display languages
}

const newsletter = {
    display: false,
    title: <>Subscribe to {person.firstName}'s Newsletter</>,
    description: <>I occasionally write about design, technology, and share thoughts on the intersection of creativity and engineering.</>
}

const social = [
    // Links are automatically displayed.
    // Import new icons in /once-ui/icons.ts
    {
        name: '+55 (61) 98271-1725',
        icon: '',
        link: 'tel:+5561982711725',
    },
    {
        name: 'instagram',
        icon: '',
        link: 'https://instagram.com/instituto_icbsb',
    },
    {
        name: 'X',
        icon: 'x',
        link: '',
    },
    {
        name: 'Email',
        icon: 'email',
        link: 'mailto:icbsb.prestacaodecontas@gmail.com',
    },
]

const home = {
    label: 'Início',
    title: `${person.name}`,
    description: `${person.seo_des}`,
    headline: (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', paddingLeft: '20px' }}>
            <span>Instituto Cultural Black Spin</span>
            <img src="https://icbsb1.wordpress.com/wp-content/uploads/2024/12/logo-black-spin-1.png" alt="Image" style={{ marginLeft: '20px', borderRadius: '0%', width: 'auto', height: '240px' }} />
        </div>
    ),
    subline: <>Nós somos uma organização dedicada à promoção, valorização e <InlineCode>difusão</InlineCode> da cultura em suas diversas formas. Com o compromisso de <InlineCode>enriquecer</InlineCode> a vida da comunidade, o instituto atua como um ponto de encontro para <InlineCode>artistas</InlineCode>, criadores e público, oferecendo uma ampla variedade de eventos culturais, como exposições de arte, apresentações musicais, espetáculos teatrais, oficinas e palestras.</>
}

const about = {
    label: 'Sobre',
    title: 'Sobre',
    description: `Meet ${person.name}, ${person.role} from ${person.location}`,
    tableOfContent: {
        display: false,
        subItems: false
    },
    avatar: {
        display: false
    },
    calendar: {
        display: false,
        link: 'https://cal.com'
    },
    intro: {
        display: true,
        title: 'Introduction',
        description: <>Nos somos uma organização dedicada à promoção, valorização e difusão da cultura em suas diversas formas. Com o compromisso de enriquecer a vida da comunidade, o instituto atua como um ponto de encontro para artistas, criadores e público, oferecendo uma ampla variedade de eventos culturais, como exposições de arte, apresentações musicais, espetáculos teatrais, oficinas e palestras.</>
    },
    work: {
        display: false, // set to false to hide this section
        title: 'Work Experience',
        experiences: [
            {
                company: 'FLY',
                timeframe: '2022 - Present',
                role: 'Senior Design Engineer',
                achievements: [
                    <>Redesigned the UI/UX for the FLY platform, resulting in a 20% increase in user engagement and 30% faster load times.</>,
                    <>Spearheaded the integration of AI tools into design workflows, enabling designers to iterate 50% faster.</>
                ],
                images: [ // optional: leave the array empty if you don't want to display images
                    {
                        src: '/images/projects/project-01/cover-01.jpg',
                        alt: 'Once UI Project',
                        width: 16,
                        height: 9
                    }
                ]
            },
            {
                company: 'Creativ3',
                timeframe: '2018 - 2022',
                role: 'Lead Designer',
                achievements: [
                    <>Developed a design system that unified the brand across multiple platforms, improving design consistency by 40%.</>,
                    <>Led a cross-functional team to launch a new product line, contributing to a 15% increase in overall company revenue.</>
                ],
                images: [ ]
            }
        ]
    },
    studies: {
        display: false, // set to false to hide this section
        title: 'Studies',
        institutions: [
            {
                name: 'University of Jakarta',
                description: <>Studied software engineering.</>,
            },
            {
                name: 'Build the Future',
                description: <>Studied online marketing and personal branding.</>,
            }
        ]
    },
    technical: {
        display: false, // set to false to hide this section
        title: 'Technical skills',
        skills: [
            {
                title: 'Figma',
                description: <>Able to prototype in Figma with Once UI with unnatural speed.</>,
                // optional: leave the array empty if you don't want to display images
                images: [
                    {
                        src: '/images/projects/project-01/cover-02.jpg',
                        alt: 'Project image',
                        width: 16,
                        height: 9
                    },
                    {
                        src: '/images/projects/project-01/cover-03.jpg',
                        alt: 'Project image',
                        width: 16,
                        height: 9
                    },
                ]
            },
            {
                title: 'Next.js',
                description: <>Building next gen apps with Next.js + Once UI + Supabase.</>,
                // optional: leave the array empty if you don't want to display images
                images: [
                    {
                        src: '/images/projects/project-01/cover-04.jpg',
                        alt: 'Project image',
                        width: 16,
                        height: 9
                    },
                ]
            }
        ]
    }
}

const blog = {
    label: 'Blog',
    title: 'Últimos Posts',
    description: `Posts de ${person.name}`,
    // Crie novas postagens no blog adicionando um novo arquivo .mdx em app/blog/posts
    // Todas as postagens serão listadas na rota /blog
}

const work = {
    label: 'Instagram',
    title: 'My projects',
    description: `Design and dev projects by ${person.name}`
    // Create new project pages by adding a new .mdx file to app/blog/posts
    // All projects will be listed on the /home and /work routes
}

const gallery = {
    label: 'Gallery',
    title: 'My photo gallery',
    description: `A photo collection by ${person.name}`,
    // Images from https://pexels.com
    images: [
        { 
            src: '/images/gallery/img-01.jpg', 
            alt: 'image',
            orientation: 'vertical'
        },
        { 
            src: '/images/gallery/img-02.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-03.jpg', 
            alt: 'image',
            orientation: 'vertical'
        },
        { 
            src: '/images/gallery/img-04.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-05.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-06.jpg', 
            alt: 'image',
            orientation: 'vertical'
        },
        { 
            src: '/images/gallery/img-07.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-08.jpg', 
            alt: 'image',
            orientation: 'vertical'
        },
        { 
            src: '/images/gallery/img-09.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-10.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-11.jpg', 
            alt: 'image',
            orientation: 'vertical'
        },
        { 
            src: '/images/gallery/img-12.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-13.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
        { 
            src: '/images/gallery/img-14.jpg', 
            alt: 'image',
            orientation: 'horizontal'
        },
    ]
}

export { person, social, newsletter, home, about, blog, work, gallery };