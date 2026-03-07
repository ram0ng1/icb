"use client";

import React, { useEffect, useState } from "react";
import { Flex, Heading, Text, Spinner } from "@/once-ui/components";
import styles from "./instagram.module.scss";

type InstagramPost = {
    id: string;
    media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
    media_url: string;
    thumbnail_url?: string;
    permalink: string;
    caption?: string;
    timestamp: string;
};

function formatDate(ts: string) {
    return new Date(ts).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function PostCard({ post, featured }: { post: InstagramPost; featured?: boolean }) {
    const isVideo = post.media_type === "VIDEO";
    const isCarousel = post.media_type === "CAROUSEL_ALBUM";
    const thumb = isVideo ? post.thumbnail_url || post.media_url : post.media_url;

    return (
        <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.card} ${featured ? styles.cardFeatured : ""}`}
            aria-label={post.caption?.slice(0, 60) || "Post do Instagram"}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                className={styles.cardMedia}
                src={thumb}
                alt={post.caption?.slice(0, 80) || "Post do Instagram"}
                loading="lazy"
            />

            <div className={styles.cardOverlay}>
                <Flex direction="column" gap="4">
                    {(isVideo || isCarousel) && (
                        <Flex>
                            <span className={`${styles.cardBadge} ${isVideo ? styles.badgeVideo : styles.badgeCarousel}`}>
                                {isVideo ? "▶ Vídeo" : "⊞ Álbum"}
                            </span>
                        </Flex>
                    )}
                    {post.caption && (
                        <Text variant="body-default-xs" className={styles.cardCaption}>
                            {post.caption}
                        </Text>
                    )}
                    <Text variant="label-default-xs" className={styles.cardDate}>
                        {formatDate(post.timestamp)}
                    </Text>
                </Flex>
            </div>
        </a>
    );
}

export default function InstagramFeed() {
    const [posts, setPosts] = useState<InstagramPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/instagram")
            .then((r) => r.json())
            .then((data) => {
                if (data.error) {
                    setError(data.error);
                } else {
                    setPosts(data.data || []);
                }
            })
            .catch(() => setError("Erro de conexão ao buscar os posts."))
            .finally(() => setLoading(false));
    }, []);

    return (
        <Flex fillWidth maxWidth="m" direction="column" gap="xl">

            {/* Cabeçalho no padrão do site */}
            <Flex direction="column" gap="s">
                <Heading variant="display-strong-xl">
                    <a
                        href="https://www.instagram.com/instituto_icbsb/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        @instituto_icbsb
                    </a>
                </Heading>
                <Flex alignItems="center" gap="8">
                    <a>
                        Siga nós no Instagram para acompanhar as novidades, eventos e bastidores do ICBSB!
                    </a>
                </Flex>
            </Flex>

            {/* Loading */}
            {loading && (
                <Flex fillWidth justifyContent="center" padding="xl">
                    <Spinner />
                </Flex>
            )}

            {/* Erro */}
            {error && (
                <Flex
                    direction="column" gap="m"
                    padding="l" radius="m"
                    border="neutral-medium" borderStyle="solid-1"
                    background="surface"
                >
                    <Text variant="body-strong-m" onBackground="danger-strong">⚠️ {error}</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                        O scraping pode falhar temporariamente por bloqueio de IP ou mudança nos sites espelho.
                        O cache expira em 1 hora — a próxima visita tentará novamente.
                    </Text>
                </Flex>
            )}

            {/* Grid de posts */}
            {!loading && !error && posts.length > 0 && (
                <>
                    <div className={styles.grid}>
                        {posts.map((post, idx) => (
                            <PostCard key={post.id} post={post} featured={idx === 0} />
                        ))}
                    </div>

                    <Flex justifyContent="center" paddingBottom="l">
                        <a
                            href="https://www.instagram.com/instituto_icbsb/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.viewMore}
                        >
                            Ver mais no Instagram →
                        </a>
                    </Flex>
                </>
            )}
        </Flex>
    );
}
