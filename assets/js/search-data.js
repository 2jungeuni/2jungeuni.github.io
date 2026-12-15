// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-tada-3rd-place-in-the-hmg-autonomous-driving-challenge",
          title: ':tada: 3rd place in the HMG Autonomous Driving Challenge',
          description: "",
          section: "News",},{id: "news-bell-started-a-research-internship-at-cj-ai-center",
          title: ':bell: Started a research internship at CJ AI Center',
          description: "",
          section: "News",},{id: "news-tada-excellence-award-in-the-optimization-grand-challenge-2025",
          title: ':tada: Excellence Award in the Optimization Grand Challenge 2025',
          description: "",
          section: "News",},{id: "news-bell-selected-as-a-fully-funded-visiting-graduate-researcher-supported-by-kiat",
          title: ':bell: Selected as a fully funded Visiting Graduate Researcher, supported by KIAT',
          description: "",
          section: "News",},{id: "news-tada-our-paper-safe-trajectory-planning-with-bernstein-polynomials-under-control-barrier-function-constraints-has-been-accepted-to-acc-2026",
          title: ':tada: Our paper, “Safe Trajectory Planning with Bernstein Polynomials Under Control Barrier Function...',
          description: "",
          section: "News",},{id: "news-tada-our-paper-prior-constrained-explorative-guidance-for-generalization-in-diffusion-motion-planning-has-been-accepted-to-icra-2026",
          title: ':tada: Our paper, “Prior-Constrained Explorative Guidance for Generalization in Diffusion Motion Planning,” has...',
          description: "",
          section: "News",},{id: "news-tada-our-paper-caffnet-hard-constraint-affine-neural-networks-has-been-accepted-to-icml-2026",
          title: ':tada: Our paper, “CAffNet: Hard Constraint-Affine Neural Networks,” has been accepted to ICML...',
          description: "",
          section: "News",},{id: "news-tada-our-paper-star-spatio-temporal-attention-rebalancing-for-eco-friendly-autonomous-mobility-on-demand-systems-has-been-accepted-to-ijcai-2026",
          title: ':tada: Our paper, “STAR: Spatio-Temporal Attention Rebalancing for Eco-Friendly Autonomous Mobility-on-Demand Systems,” has...',
          description: "",
          section: "News",},{id: "news-bell-i-ll-be-at-acc-may-new-orleans-l4dc-june-la-informs-tsl-july-cambridge-and-ijcai-aug-bremen-if-you-re-around-let-s-grab-a-coffee-️",
          title: ':bell: I’ll be at ACC (May, New Orleans), L4DC (June, LA), INFORMS TSL...',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-an-invited-talk-online-at-yonsei-university",
          title: ':microphone: I gave an invited talk online at Yonsei University.',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-an-invited-talk-in-person-at-ajou-university",
          title: ':microphone: I gave an invited talk in person at Ajou University.',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
