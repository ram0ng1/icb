import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Flex, Heading, Text, SmartImage, SmartLink, Button } from "@/once-ui/components";

// Este é um Server Component
const Transparencia = async () => {
    // Caminho do diretório dos arquivos MDX
    const dirPath = path.join(process.cwd(), "src/app/[locale]/transparencia/ptbr");

    // Listando todos os arquivos MDX na pasta
    const files = fs.readdirSync(dirPath).filter((file) => file.endsWith(".mdx"));

    // Ler o conteúdo e os metadados (frontmatter) de cada arquivo MDX
    const posts = files.map((file) => {
        const filePath = path.join(dirPath, file);
        const content = fs.readFileSync(filePath, "utf8");
        const { data, content: postContent } = matter(content); // Extrai metadados e conteúdo

        return {
            title: data.title || "Sem título",
            images: data.images || [],
            summary: data.summary || "",
            href: data.href || "",
            content: postContent,
        };
    });

    // Caminho para o documento .docx
    const docxUrl = "/docs/transparencia.docx";

    return (
        <Flex direction="column" alignItems="center">
            {/* Texto de introdução */}
            <Heading variant="display-strong-xl">
                Transparência
            </Heading>
            <Text variant="body-default-l">
                Bem-vindo à página de Transparência do Instituto Cultural Black Spin. Nosso compromisso é
                garantir que todas as nossas ações e decisões sejam conduzidas com clareza e
                responsabilidade. Aqui, você encontrará informações detalhadas sobre os editais aprovados
                dos nossos projetos, refletindo nosso compromisso com a cultura, a diversidade e a
                inclusão.
            </Text>

            {/* Botão para baixar o documento */}
            <a
                href={docxUrl}
                download
                style={{ 
                    marginTop: "20px", 
                    textDecoration: "none", 
                    display: "flex", 
                    alignItems: "center", 
                    backgroundColor: "var(--primary-color)", 
                    color: "white", 
                    padding: "10px 20px", 
                    borderRadius: "4px", 
                    textAlign: "center" 
                }}
            >
                Baixar Documento de Transparência (.docx)
            </a>

            <div style={{ marginBottom: "spacing-4" }}></div>

            {/* Lista de posts */}
            {posts.length > 0 ? (
                <Flex
                    direction="row"
                    justifyContent="center"
                    alignItems="stretch"
                >
                    {posts.map((post, index) => (
                        <Flex
                            key={index}
                            direction="column"
                            style={{
                                border: "1px solid var(--neutral-alpha-weak)",
                                borderRadius: "8px",
                                flex: "1 1 300px", // Adjusted to be responsive
                                maxWidth: "360px",
                                backgroundColor: "var(--neutral-background)",
                                overflow: "hidden",
                                margin: "16px", // Espaçamento entre os grids
                            }}
                        >
                            {/* Miniatura (Thumbnail) */}
                            {post.images?.length > 0 && (
                                <SmartImage
                                    src={post.images[0]} // Mostra a primeira imagem
                                    alt={post.title}
                                    style={{
                                        width: "100%",
                                        aspectRatio: "16 / 10", // Proporção do YouTube
                                        objectFit: "cover",
                                    }}
                                />
                            )}

                            {/* Informações do Card */}
                            <Flex direction="column">
                                {/* Título */}
                                <Heading variant="heading-strong-s">{post.title}</Heading>

                                {/* Resumo */}
                                {post.summary && (
                                    <Text variant="body-default-s" onBackground="neutral-weak">
                                        {post.summary.length > 200 ? `${post.summary.slice(0, 200)}...` : post.summary}
                                    </Text>
                                )}

                                {/* Link para detalhes */}
                                {post.href && (
                                    <SmartLink
                                        href={post.href}
                                        suffixIcon="chevronRight"
                                        style={{
                                            marginTop: "auto",
                                            width: "fit-content",
                                        }}
                                    >
                                        Mais Informações
                                    </SmartLink>
                                )}
                            </Flex>
                        </Flex>
                    ))}
                </Flex>
            ) : (
                <Flex
                    direction="column"
                    justifyContent="center"
                    alignItems="center"
                >
                    <Text variant="display-strong-l">
                        Ainda sem informativos
                    </Text>
                </Flex>
            )}
        </Flex>
    );
};

export default Transparencia;
