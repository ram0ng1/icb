import { renderContent } from "@/app/resources";
import { Flex, IconButton, SmartLink, Text } from "@/once-ui/components";
import { useTranslations } from "next-intl";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import styles from './Footer.module.scss';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    const t = useTranslations();
    const { person, social } = renderContent(t);

    return (
        <Flex
            as="footer"
            position="relative"
            fillWidth padding="8"
            justifyContent="center" mobileDirection="column"
            className={styles.footer}>
            <Flex
                className={styles.mobile}
                fillWidth maxWidth="m" paddingX="40" gap="8"
                justifyContent="center" alignItems="center" direction="column">
                <Text
                    variant="body-default-s"
                    onBackground="neutral-strong">
                    <Text
                        onBackground="neutral-weak">
                        © {currentYear} /
                    </Text>
                    <Text paddingX="4">
                        {person.name}
                    </Text>
                    <Text onBackground="neutral-weak">
                        / Desenvolvido com amor ❤️ por
                        <SmartLink style={{ marginLeft: '0.25rem', color: 'inherit' }} href="https://ramonguilherme.com.br">
                            Ramon Guilherme
                        </SmartLink>
                    </Text>
                </Text>
                <Flex
                    className={styles.additionalInfo}
                    fillWidth maxWidth="m" paddingY="8" paddingX="16" gap="8"
                    justifyContent="center" alignItems="center" direction="row">
                    <Flex alignItems="center" gap="8">
                        <FaMapMarkerAlt />
                        <Text variant="body-default-s" onBackground="neutral-strong">
                            <SmartLink style={{ color: 'inherit' }} href="https://www.google.com/maps/search/?api=1&query=QD:+04+LT:+07+SL:+202+Setor+Norte+Brazlandia+DF" target="_blank">
                                QD: 04 LT: 07 SL: 202<br />
                                Setor Norte – Brazlandia – DF
                            </SmartLink>
                        </Text>
                    </Flex>
                    <Flex alignItems="center" gap="8">
                        <FaEnvelope />
                        <Text variant="body-default-s" onBackground="neutral-strong">
                            <SmartLink style={{ color: 'inherit' }} href="mailto:icbsb.prestacaodecontas@gmail.com">
                                E-mail
                            </SmartLink>
                        </Text>
                    </Flex>
                    <Flex alignItems="center" gap="8">
                        <FaPhone />
                        <Text variant="body-default-s" onBackground="neutral-strong">
                            <SmartLink style={{ color: 'inherit' }} href="tel:+5561982711725">
                                +55 (61) 98271-1725
                            </SmartLink>
                        </Text>
                    </Flex>
                </Flex>
            </Flex>
            <Flex height="80" show="s"></Flex>
        </Flex>
    );
};