import React from 'react';
import { Item } from './MockData';
import { TouchableOpacity } from 'react-native/Libraries/Components/Touchable/TouchableOpacity';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native/Libraries/Components/View/View';
import { Image } from 'react-native/Libraries/Image/Image';
import { Text } from 'react-native/Libraries/Text/Text';
import { StyleSheet } from 'react-native';
import { Colors } from './Colors';

type ItemListProps ={
    item: Item;
    index: number;
    tooglePizzaSize:(item: Item)=>void;
}

const Items=({item, tooglePizzaSize}:ItemListProps) => {
    return(
        <TouchableOpacity>
            <LinearGradient 
            colors={['#1b1D23', "#111217"]} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 1 }}
            style={styles.gradientCard}>
                <View style={styles.item}>
                    <View style={styles.imageContainer}>
                        <Image source={item.image} style={styles.image}/>
                        {item.isNew && (
                            <View style={styles.badgeNew}>
                                <Text style={styles.badgeText}>NEW</Text>
                            </View>
                        )}
                        {!item.isNew && (
                            <View style={[styles.badgeNew, styles.hitBadge]}>
                                <Text style={styles.badgeText}>HIT</Text>
                            </View>
                        )}
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
    gradientCard:{
        marginHorizontal:14,
        borderRadius:16,
        padding:1
    },
    item:{
        backgroundColor: Colors.panel,
        borderRadius:14,
        padding:12,
        gap:12,
        minHeight:120,
        flexDirection:'row',
        alignItems:'center',
        borderWidth:1,
        borderColor:Colors.borderMuted,
    },
    imageContainer:{
        justifyContent:'center',
        alignItems:'center'
    },
    image:{
        width:110,
        height:110,
        resizeMode:'cover',
        borderRadius:12
    },
    badgeNew:{
        position:'absolute',
        top:6,
        left:6,
        backgroundColor:Colors.red,
        paddingHorizontal:12,
        paddingVertical:4,
        borderRadius:10
    },
    badgeText:{
        color:Colors.white,
        fontSize:11,
        fontWeight:'700'
    },
    hitBadge:{
        backgroundColor:Colors.orange
    }
});