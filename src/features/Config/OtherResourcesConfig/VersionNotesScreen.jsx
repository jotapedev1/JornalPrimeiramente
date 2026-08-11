import React, {useState} from 'react';
import {
    View,
    Text,
    StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';

const VersionNotesScreen = ({navigation}) => {
    const versions = [
        {
            version: "1.0.0",
            date: "??/09/2026",
            features: [
                "+ Lançamento inicial do aplicativo",
                "+ Tela de login e cadastro",
                "+ Visualização de edições e artigos",
                "+ Busca de conteúdo",
                "+ Sistema de favoritos",
                "+ Dashboard com estatísticas",
                "+ Autenticação JWT",
                "+ Design responsivo",
            ]
        }
    ];

    return (
        <ScrollView style={styles.container}>
            {versions.map((v, index) => (
                <View key={index} style={styles.versionContainer}>
                    <View style={styles.versionHeader}>
                        <Text style={styles.versionTitle}>Versão {v.version}</Text>
                        <Text style={styles.versionDate}>{v.date}</Text>
                    </View>

                    <View style={styles.featuresList}>
                        {v.features.map((feature, i) => (
                            <Text key={i} style={styles.featureItem}>
                                {feature}
                            </Text>
                        ))}
                    </View>
                </View>
            ))}
        </ScrollView>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    versionContainer: {
        marginBottom: 30,
        padding: 16,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    versionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    versionTitle: {
        fontSize: 18,
        fontFamily: 'Lalezar_400Regular',
        color: '#333',
    },
    versionDate: {
        fontSize: 14,
        color: '#999',
        fontFamily: 'Inter-Regular',
    },
    featuresList: {
        gap: 4,
    },
    featureItem: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: '#555',
        lineHeight: 24,
        paddingVertical: 2,
    },
});


export default VersionNotesScreen;