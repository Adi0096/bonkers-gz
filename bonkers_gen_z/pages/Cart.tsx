import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button, Input, Card } from '../components/UI';
import { Trash2, Minus, Plus, CreditCard, ShoppingBag, CheckCircle, Wallet, Bitcoin, Lock, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, createOrder, user } = useStore();
  const [checkoutStep, setCheckoutStep] = useState<'CART' | 'DETAILS' | 'SUCCESS'>('CART');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'CRYPTO'>('CARD');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep('DETAILS');
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const parts = [];
    for (let i = 0; i < v.length; i += 4) {
      parts.push(v.substring(i, i + 4));
    }
    setCardNumber(parts.join(' ').substring(0, 19));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/[^0-9]/g, '');
    if (v.length > 2) {
      v = v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    setCardExpiry(v.substring(0, 5));
  };

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate processing
    setTimeout(() => {
      createOrder({ 
        address, 
        paymentMethod: paymentMethod === 'CARD' ? `Card ending ${cardNumber.slice(-4)}` : 'Crypto Wallet' 
      });
      setLoading(false);
      setCheckoutStep('SUCCESS');
    }, 2500);
  };

  if (checkoutStep === 'SUCCESS') {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 animate-in fade-in zoom-in duration-500">
        <div className="mb-6 text-acid animate-bounce">
          <CheckCircle size={80} />
        </div>
        <h1 className="text-4xl font-bold mb-4 uppercase tracking-tighter">Order Secured</h1>
        <p className="text-gray-400 mb-8 max-w-md font-mono text-sm">
          Transaction Hash: 0x{Math.random().toString(16).substr(2, 30)}<br/>
          Your gear is being processed in the quantum realm. Expect delivery soon.
        </p>
        <Button onClick={() => { setCheckoutStep('CART'); navigate('/shop'); }}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  if (checkoutStep === 'DETAILS') {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
        {/* Order Summary Sidebar */}
        <div className="md:w-1/3 order-2 md:order-1">
          <div className="bg-surface border-2 border-white/10 p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4 uppercase text-gray-400">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-3 text-sm">
                   <img src={item.image} className="w-12 h-12 object-cover border border-white/20" alt="prod" />
                   <div>
                     <div className="font-bold">{item.name}</div>
                     <div className="text-gray-500">Size: {item.selectedSize} | x{item.quantity}</div>
                   </div>
                   <div className="ml-auto font-mono text-acid">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between text-xl font-black text-white">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <Button variant="outline" onClick={() => setCheckoutStep('CART')} className="mt-6 w-full text-xs">
              &larr; Back to Cart
            </Button>
          </div>
        </div>

        {/* Payment Gateway Main */}
        <div className="flex-1 order-1 md:order-2">
          <Card className="shadow-neo-acid border-acid">
            <div className="flex items-center gap-2 mb-8 border-b border-white/10 pb-4">
               <Lock className="text-acid" size={20} />
               <h2 className="text-2xl font-black uppercase tracking-tighter">Secure Checkout</h2>
            </div>

            <form onSubmit={submitOrder} className="space-y-6">
              {/* Shipping */}
              <div className="space-y-4">
                 <h3 className="text-sm font-bold uppercase text-gray-500 tracking-widest">1. Shipping</h3>
                 <Input 
                    label="Delivery Address" 
                    value={address} 
                    onChange={e => setAddress(e.target.value)} 
                    required 
                    placeholder="123 Neo-Tokyo St, Sector 7"
                    className="bg-black/40"
                 />
              </div>

              {/* Payment Method Tabs */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase text-gray-500 tracking-widest">2. Payment Method</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CARD')}
                    className={`p-4 border-2 flex flex-col items-center gap-2 font-bold uppercase transition-all ${
                      paymentMethod === 'CARD' 
                      ? 'border-acid bg-acid/10 text-acid shadow-[0_0_10px_rgba(204,255,0,0.2)]' 
                      : 'border-white/10 text-gray-500 hover:border-white/30'
                    }`}
                  >
                    <CreditCard size={24} /> Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CRYPTO')}
                    className={`p-4 border-2 flex flex-col items-center gap-2 font-bold uppercase transition-all ${
                      paymentMethod === 'CRYPTO' 
                      ? 'border-hotpink bg-hotpink/10 text-hotpink shadow-[0_0_10px_rgba(255,0,255,0.2)]' 
                      : 'border-white/10 text-gray-500 hover:border-white/30'
                    }`}
                  >
                    <Bitcoin size={24} /> Crypto
                  </button>
                </div>

                {paymentMethod === 'CARD' && (
                  <div className="bg-black/30 p-6 border border-white/10 rounded-lg relative overflow-hidden group">
                     {/* Visual Card */}
                     <div className="mb-8 perspective-1000 relative h-48 w-full max-w-sm mx-auto">
                        <div className={`w-full h-full transition-transform duration-700 transform-style-3d relative ${isFlipped ? 'rotate-y-180' : ''}`} style={{transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'}}>
                          {/* Front */}
                          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black rounded-xl p-6 text-white border border-white/20 shadow-xl flex flex-col justify-between backface-hidden" style={{backfaceVisibility: 'hidden'}}>
                             <div className="flex justify-between items-start">
                               <div className="w-12 h-8 bg-yellow-500/80 rounded-md flex items-center justify-center">
                                 <div className="w-8 h-5 border border-black/20 rounded-sm"></div>
                               </div>
                               <span className="font-mono text-xl italic font-bold opacity-50">VISA</span>
                             </div>
                             <div className="font-mono text-2xl tracking-widest drop-shadow-md">
                               {cardNumber || '0000 0000 0000 0000'}
                             </div>
                             <div className="flex justify-between items-end">
                               <div>
                                 <div className="text-[10px] uppercase text-gray-400">Card Holder</div>
                                 <div className="font-bold uppercase tracking-wide truncate max-w-[200px]">{cardName || 'YOUR NAME'}</div>
                               </div>
                               <div>
                                 <div className="text-[10px] uppercase text-gray-400">Expires</div>
                                 <div className="font-mono font-bold">{cardExpiry || 'MM/YY'}</div>
                               </div>
                             </div>
                          </div>
                          
                          {/* Back */}
                          <div className="absolute inset-0 bg-gradient-to-bl from-gray-800 to-black rounded-xl py-6 text-white border border-white/20 shadow-xl flex flex-col backface-hidden rotate-y-180" style={{backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
                             <div className="w-full h-10 bg-black mt-2"></div>
                             <div className="px-6 mt-4">
                               <div className="text-[10px] uppercase text-right text-gray-400 pr-2">CVC</div>
                               <div className="bg-white text-black font-mono text-right pr-2 py-1 rounded font-bold">{cardCvc || '123'}</div>
                             </div>
                             <div className="mt-auto px-6 pb-4 flex justify-center opacity-50">
                               <CreditCard size={32} />
                             </div>
                          </div>
                        </div>
                     </div>

                     {/* Inputs */}
                     <Input 
                        label="Card Number" 
                        value={cardNumber} 
                        onChange={handleCardNumberChange} 
                        maxLength={19}
                        placeholder="0000 0000 0000 0000"
                        onFocus={() => setIsFlipped(false)}
                        required
                     />
                     <Input 
                        label="Card Holder Name" 
                        value={cardName} 
                        onChange={e => setCardName(e.target.value)} 
                        placeholder="JOHN DOE"
                        onFocus={() => setIsFlipped(false)}
                        required
                     />
                     <div className="grid grid-cols-2 gap-4">
                        <Input 
                          label="Expiry Date" 
                          value={cardExpiry} 
                          onChange={handleExpiryChange} 
                          placeholder="MM/YY"
                          maxLength={5}
                          onFocus={() => setIsFlipped(false)}
                          required
                        />
                        <Input 
                          label="CVC" 
                          value={cardCvc} 
                          onChange={e => setCardCvc(e.target.value.replace(/[^0-9]/g, '').substring(0,3))} 
                          placeholder="123"
                          maxLength={3}
                          type="password"
                          onFocus={() => setIsFlipped(true)}
                          onBlur={() => setIsFlipped(false)}
                          required
                        />
                     </div>
                  </div>
                )}

                {paymentMethod === 'CRYPTO' && (
                  <div className="bg-black/30 p-8 border border-white/10 rounded-lg text-center flex flex-col items-center justify-center min-h-[300px]">
                    <div className="bg-white p-2 rounded-lg mb-4">
                       {/* Mock QR Code */}
                       <div className="w-40 h-40 bg-black flex flex-wrap content-start">
                          {[...Array(64)].map((_, i) => (
                             <div key={i} className={`w-5 h-5 ${Math.random() > 0.5 ? 'bg-white' : 'bg-black'}`}></div>
                          ))}
                       </div>
                    </div>
                    <p className="font-mono text-sm text-acid break-all mb-4">
                      0x71C7656EC7ab88b098defB751B7401B5f6d8976F
                    </p>
                    <div className="flex gap-2 text-xs text-gray-400 uppercase tracking-widest mb-6">
                      <span>Send Only ETH (ERC-20)</span>
                    </div>
                    <Button type="button" variant="outline" className="flex items-center gap-2">
                       <Wallet size={18} /> Connect Wallet (Metamask)
                    </Button>
                  </div>
                )}
              </div>

              <Button fullWidth disabled={loading} className="relative py-4 text-xl">
                {loading ? (
                  <span className="flex items-center justify-center gap-2 animate-pulse">
                    <RefreshCw className="animate-spin" /> PROCESSING PAYMENT...
                  </span>
                ) : (
                  `PAY $${total.toFixed(2)}`
                )}
              </Button>
              
              <div className="flex justify-center gap-4 text-gray-500 opacity-50 mt-4">
                 <CreditCard size={24} /> <Wallet size={24} /> <Lock size={24} />
              </div>
            </form>
          </Card>
        </div>
      </div>
    );
  }

  // Cart View
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl md:text-6xl font-black mb-8 text-white uppercase flex items-center gap-4">
        Your Stash <ShoppingBag className="text-acid h-10 w-10 md:h-16 md:w-16" />
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 border-2 border-white/10 border-dashed">
          <p className="text-2xl text-gray-500 mb-6 font-mono">CART_IS_EMPTY_NULL</p>
          <Button onClick={() => navigate('/shop')}>Initiate Shopping Protocol</Button>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {cart.map((item, idx) => (
              <div key={`${item.id}-${item.selectedSize}-${idx}`} className="flex gap-4 p-4 bg-surface border border-white/10 hover:border-hotpink transition-colors">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover border border-white/20" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-lg uppercase">{item.name}</h3>
                    <div className="text-right font-bold text-xl">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1">
                     <span className="text-xs bg-white/10 px-2 py-0.5 border border-white/20">SIZE: {item.selectedSize}</span>
                     <p className="text-acid font-mono text-sm">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-white/30">
                      <button onClick={() => updateCartQuantity(item.id, item.selectedSize, -1)} className="p-1 hover:bg-white/10"><Minus size={14}/></button>
                      <span className="px-3 font-mono">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.selectedSize, 1)} className="p-1 hover:bg-white/10"><Plus size={14}/></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-red-500 hover:text-red-400">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="md:w-80">
            <div className="bg-acid p-6 shadow-neo sticky top-24 text-black">
              <h2 className="text-2xl font-black mb-4 uppercase border-b-2 border-black pb-2">Summary</h2>
              <div className="flex justify-between mb-2 font-bold">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-sm font-mono opacity-75">
                <span>Shipping</span>
                <span>FREE_W_PRIME</span>
              </div>
              <div className="flex justify-between text-xl font-black border-t-2 border-black pt-4 mb-6">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Button fullWidth onClick={handleCheckout} className="bg-black text-white hover:bg-gray-800 shadow-none border-0">
                PROCEED TO CHECKOUT
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};