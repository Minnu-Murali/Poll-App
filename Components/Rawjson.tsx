import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Rawjson = ({route}: any) => {
  const Json =route.params.input;
  console.warn(Json)
  return (
    <View style={styles.rawjson}>
      <Text>{Json}</Text>
    </View>
  )
}

export default Rawjson

const styles = StyleSheet.create({
  rawjson:{
    flex :1
  }
})