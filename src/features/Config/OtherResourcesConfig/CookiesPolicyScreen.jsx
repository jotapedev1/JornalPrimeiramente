import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

const TermsOfServiceScreen = ({ navigation }) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>O que são Cookies?</Text>
                <Text style={styles.paragraph}>
                    Cookies são pequenos arquivos de texto que são armazenados
                    no seu dispositivo quando você visita um site ou aplicativo.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Como Usamos Cookies</Text>
                <Text style={styles.paragraph}>
                    O Jornal Primeiramente utiliza cookies para:
                </Text>
                <Text style={styles.bullet}>• Manter sua sessão ativa</Text>
                <Text style={styles.bullet}>• Personalizar sua experiência</Text>
                <Text style={styles.bullet}>• Analisar o uso do aplicativo</Text>
                <Text style={styles.bullet}>• Melhorar nossos serviços</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Tipos de Cookies</Text>
                <Text style={styles.bullet}>
                    <Text style={styles.bulletBold}>Cookies Essenciais:</Text>
                    {" "}Necessários para o funcionamento básico do aplicativo.
                </Text>
                <Text style={styles.bullet}>
                    <Text style={styles.bulletBold}>Cookies de Preferência:</Text>
                    {" "}Lembram suas escolhas e configurações.
                </Text>
                <Text style={styles.bullet}>
                    <Text style={styles.bulletBold}>Cookies Analíticos:</Text>
                    {" "}Ajudam a entender como você usa o aplicativo.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Gerenciamento de Cookies</Text>
                <Text style={styles.paragraph}>
                    Você pode controlar ou desabilitar os cookies através
                    das configurações do seu dispositivo.
                </Text>
                <Text style={styles.paragraph}>
                    Para mais informações, consulte as configurações de
                    privacidade do seu smartphone.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Atualizações</Text>
                <Text style={styles.paragraph}>
                    Esta política pode ser atualizada periodicamente.
                    Recomendamos que você a revise regularmente.
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontFamily: 'Lalezar_400Regular',
        color: '#333',
        marginBottom: 8,
    },
    paragraph: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: '#555',
        lineHeight: 22,
        marginBottom: 8,
    },
    bullet: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: '#555',
        lineHeight: 22,
        marginBottom: 4,
        paddingLeft: 16,
    },
    bulletBold: {
        fontWeight: 'bold',
    },
});

export default TermsOfServiceScreen;