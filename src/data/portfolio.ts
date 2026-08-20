import imagemSIGEP from "../assets/ImagemSIGEP.png"
import imagemPegaLadrao from "../assets/Pega_Ladrao.png"
import imagemReqMind from "../assets/ReqMind.png"

export type Projeto = {
  titulo: string
  descricao: string
  tecnologias: string[]
  repositorio: string
  demonstracao?: string
  imagem?: string
  imagemAlt?: string
}

export const tecnologias = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML",
  "CSS",
  "Git",
]

export const projetos: Projeto[] = [
  {
    titulo: "SIGEP - Sistema de Gestão de Presídios",
    descricao:
      "Este projeto visa desenvolver uma solução tecnológica para otimizar a gestão de presídios, melhorando a eficiência operacional e a segurança.",
    tecnologias: ["React", "TypeScript", "Tailwind CSS"],
    repositorio: "https://github.com/MrSmile100/SIGEP/tree/main",
    imagem: imagemSIGEP,
    imagemAlt: "Tela do sistema SIGEP",
  },
  {
    titulo: "Outro projeto",
    descricao:
      "Pega Ladrão é um jogo de tabuleiro em que os guardas tentam cercar o ladrão antes que ele roube o tesouro do castelo e volte à sua base.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    repositorio: "https://github.com/Ismael1012/Pega_Ladrao",
    imagem: imagemPegaLadrao,
    imagemAlt: "Imagem do jogo Pega Ladrão",
  },
  {
    titulo: "Projeto em desenvolvimento",
    descricao:
      "O ReqMind usa agentes de IA para extrair, classificar e revisar requisitos de software a partir de descrições textuais.",
    tecnologias: ["React", "API REST"],
    repositorio: "https://github.com/Ismael1012/ReqMind",
    imagem: imagemReqMind,
    imagemAlt: "Tela do sistema ReqMind",
  },
]
