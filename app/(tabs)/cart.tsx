import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../components/Colors';
import { Ionicons } from '@expo/vector-icons';


const BasketScreen = ()=>{
    const orders= useOrderStore((state)=> state.orders);
    const clearOrders = useOrderStore((state)=> state.clearOrders);
    const removeOrder = useOrderStore((state)=> state.removeOrder);
    const confirmOrder = useOrderStore((state)=> state.confirmOrder);

    
}