"use client";

import React from "react";
import { Flex, Heading, Button } from "@/once-ui/components";

const TermoDeFormento = () => {
    const pdfUrls = [
        { url: "/pdfs/termo-de-formento.pdf",  label: "Termo de Fomento 1" },
        { url: "/pdfs/termo-de-formento2.pdf", label: "Termo de Fomento 2" },
        { url: "/pdfs/Termo%20de%20Fomento%20Presid%C3%AAncia%20JUVENTUDE.pdf", label: "Termo de Fomento Presidência JUVENTUDE" },
    ];

    return (
        <Flex direction="column" alignItems="center">
            {/* Título da Página */}
            <Heading variant="display-strong-xl">
                Termo de Formento
            </Heading>

            {/* Exibição dos PDFs */}
            {pdfUrls.map((item, index) => (
                <div key={index} style={{ marginBottom: "2rem", width: "100%" }}>
                    <Heading variant="display-strong-s" style={{ marginBottom: "0.75rem" }}>
                        {item.label}
                    </Heading>
                    <iframe
                        src={item.url}
                        title={item.label}
                        style={{
                            width: "100%",
                            height: "80vh",
                            border: "none",
                        }}
                    ></iframe>
                    <Button
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Visualizar em nova guia
                    </Button>
                </div>
            ))}
        </Flex>
    );
};

export default TermoDeFormento;
