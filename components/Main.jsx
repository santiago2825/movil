import React from 'react'
import {View, StyleSheet} from 'react-native'
import RepositoryList from './RepositoryList'

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f4',
        padding: 50,
    },
});

const Main = () => {
    return (
        <View style={styles.container}>
            <RepositoryList />
        </View>
    )
}

export default Main