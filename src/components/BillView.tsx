import { View } from 'react-native';

import type { Bill } from '@/lib/order';
import { rupees } from '@/theme';
import { Row } from './ui';

export const BillView = ({ bill }: { bill: Bill }) => (
  <View style={{ gap: 4 }}>
    <Row left="Items" right={rupees(bill.items)} />
    <Row left="Delivery" right={bill.delivery ? rupees(bill.delivery) : 'Free'} />
    <Row left="GST (5%)" right={rupees(bill.gst)} />
    <Row strong left="Total" right={rupees(bill.total)} />
  </View>
);
