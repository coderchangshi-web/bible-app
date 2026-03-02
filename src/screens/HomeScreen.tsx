import React, { useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { initDB, isBibleEmpty } from '../database/init'
import { importBibleData } from '../database/bibleImporter'

export default function HomeScreen() {

  useEffect(() => {
    console.log("HomeScreen mounted")
    initDB()

    if (isBibleEmpty()) {
      console.log('开始导入圣经数据...')
      importBibleData()
    } else {
      console.log('圣经数据已存在')
    }
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.text}>圣经数据库准备完成 📖</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18 }
})
