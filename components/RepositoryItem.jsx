import React from 'react'
import {View, StyleSheet, Image} from 'react-native'
import Text from './Text'

const styles = StyleSheet.create({
    container: {
        padding: 15,
        paddingVertical: 10,
    },
    headerContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 5,
        marginRight: 15,
    },
    headerContent: {
        flex: 1,
        justifyContent: 'center',
    },
    fullName: {
        marginBottom: 5,
    },
    description: {
        marginBottom: 10,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statLabel: {
        marginTop: 5,
    },
});

const RepositoryItem = ({item}) => {
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Image source={{uri: item.owner.avatar_url}} style={styles.avatar} />
                <View style={styles.headerContent}>
                    <Text style={styles.fullName}>{item.name}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </View>
            </View>
            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text>{item.stargazers_count}</Text>
                    <Text style={styles.statLabel}>Stars</Text>
                </View>
                <View style={styles.statItem}>
                    <Text>{item.forks_count}</Text>
                    <Text style={styles.statLabel}>Forks</Text>
                </View>
                <View style={styles.statItem}>
                    <Text>{item.open_issues_count}</Text>
                    <Text style={styles.statLabel}>Open Issues</Text>
                </View>
            </View>
        </View>
    );
};

export default RepositoryItem;