<template>
  <div class="success-page">
    <div class="content">
      <div class="checkmark">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h1>Order Placed!</h1>
      <p>Your order has been placed successfully. We'll send you a confirmation shortly.</p>
      <div class="order-info">
        <div class="info-row">
          <span>Order ID</span>
          <span>#{{ orderId }}</span>
        </div>
        <div class="info-row">
          <span>Estimated Delivery</span>
          <span>3-5 Business Days</span>
        </div>
        <div class="info-row">
          <span>Status</span>
          <span class="status">Processing</span>
        </div>
      </div>
      <button class="home-btn" @click="$router.push('/')">Continue Shopping</button>
      <button class="orders-btn" @click="$router.push('/profile')">View Orders</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderSuccessView',
  data() {
    return { orderId: Math.floor(Math.random() * 90000) + 10000 }
  }
}
</script>

<style scoped>
.success-page { display: flex; align-items: center; justify-content: center; min-height: 100vh; background: var(--bg); padding: 20px; }
.content { display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center; width: 100%; }
.checkmark { width: 88px; height: 88px; border-radius: 50%; background: #22C55E; display: flex; align-items: center; justify-content: center; animation: pop 0.4s ease; }
@keyframes pop { 0% { transform: scale(0); } 70% { transform: scale(1.1); } 100% { transform: scale(1); } }
h1 { font-size: 26px; font-weight: 700; color: var(--text-primary); margin: 0; }
p { font-size: 14px; color: var(--text-muted); line-height: 1.6; max-width: 280px; margin: 0; }
.order-info { width: 100%; background: var(--surface); border-radius: 16px; padding: 16px; }
.info-row { display: flex; justify-content: space-between; font-size: 14px; padding: 8px 0; border-bottom: 1px solid var(--border); }
.info-row:last-child { border-bottom: none; }
.info-row span:first-child { color: var(--text-muted); }
.info-row span:last-child { font-weight: 600; color: var(--text-primary); }
.status { color: #F59E0B !important; }
.home-btn { width: 100%; padding: 16px; border-radius: 14px; background: var(--accent); color: #fff; border: none; font-size: 16px; font-weight: 700; cursor: pointer; }
.orders-btn { width: 100%; padding: 16px; border-radius: 14px; background: var(--surface); color: var(--text-primary); border: 1px solid var(--border); font-size: 16px; font-weight: 600; cursor: pointer; }
</style>
