import React, { useState, useRef } from 'react';

function ProductCard({ product, quantity, onQuantityChange, onSkip, onAdd }) {
  const { id, name, description, category, image } = product;
  
  // Swipe gesture state
  const [touchStart, setTouchStart] = useState(0);
  const [touchCurrent, setTouchCurrent] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [exitDirection, setExitDirection] = useState(null);
  const [particles, setParticles] = useState([]);
  const [hasVibrated, setHasVibrated] = useState(false);
  const cardRef = useRef(null);

  // Category color mapping
  const getCategoryColor = (category) => {
    const colors = {
      'Produce': 'bg-green-100 text-green-800',
      'Dairy': 'bg-blue-100 text-blue-800',
      'Meat': 'bg-red-100 text-red-800',
      'Pantry': 'bg-yellow-100 text-yellow-800',
      'Frozen': 'bg-cyan-100 text-cyan-800',
      'Beverages': 'bg-purple-100 text-purple-800',
      'Bakery': 'bg-orange-100 text-orange-800',
      'Snacks': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  // Generate particles
  const generateParticles = (direction) => {
    const newParticles = [];
    const particleCount = 8;
    const emoji = direction === 'right' ? '💚' : '✖️';
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: Math.random(),
        emoji,
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        delay: i * 30
      });
    }
    
    setParticles(newParticles);
    
    // Clear particles after animation
    setTimeout(() => setParticles([]), 800);
  };

  // Haptic feedback
  const triggerHaptic = (pattern) => {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  // Touch handlers
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
    setIsSwiping(true);
    setHasVibrated(false);
  };

  const handleTouchMove = (e) => {
    if (!isSwiping) return;
    setTouchCurrent(e.touches[0].clientX);
    
    // Trigger haptic when threshold is reached
    const diff = e.touches[0].clientX - touchStart;
    if (Math.abs(diff) > 100 && !hasVibrated) {
      triggerHaptic(50);
      setHasVibrated(true);
    }
  };

  const handleTouchEnd = () => {
    if (!isSwiping) return;
    
    const diff = touchCurrent - touchStart;
    const swipeThreshold = 100;

    if (Math.abs(diff) > swipeThreshold) {
      setIsExiting(true);
      
      if (diff > 0) {
        // Swiped right - Add
        setExitDirection('right');
        generateParticles('right');
        triggerHaptic([50, 30, 50]); // Success pattern
        setTimeout(() => {
          onAdd();
          resetSwipe();
        }, 300);
      } else {
        // Swiped left - Skip
        setExitDirection('left');
        generateParticles('left');
        triggerHaptic([30]); // Simple tap
        setTimeout(() => {
          onSkip();
          resetSwipe();
        }, 300);
      }
    } else {
      // Reset if swipe wasn't far enough
      resetSwipe();
    }
  };

  const resetSwipe = () => {
    setTouchStart(0);
    setTouchCurrent(0);
    setIsSwiping(false);
    setIsExiting(false);
    setExitDirection(null);
  };

  // Calculate transform and opacity
  const getTransform = () => {
    if (isExiting) {
      return exitDirection === 'right' ? 'translateX(150%)' : 'translateX(-150%)';
    }
    if (isSwiping && touchCurrent !== 0) {
      const diff = touchCurrent - touchStart;
      return `translateX(${diff}px) rotate(${diff * 0.1}deg)`;
    }
    return 'translateX(0) rotate(0)';
  };

  const getOpacity = () => {
    if (isExiting) return 0;
    if (isSwiping && touchCurrent !== 0) {
      const diff = Math.abs(touchCurrent - touchStart);
      return Math.max(0.5, 1 - diff / 400);
    }
    return 1;
  };

  const getOverlayColor = () => {
    if (!isSwiping || touchCurrent === 0) return 'transparent';
    const diff = touchCurrent - touchStart;
    const opacity = Math.min(Math.abs(diff) / 200, 0.3);
    
    if (diff > 0) {
      return `rgba(34, 197, 94, ${opacity})`; // Green for add
    } else {
      return `rgba(239, 68, 68, ${opacity})`; // Red for skip
    }
  };

  return (
    <div 
      ref={cardRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 max-w-md mx-auto relative overflow-hidden touch-none"
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: isExiting ? 'all 300ms ease-out' : isSwiping ? 'none' : 'all 200ms ease-out',
      }}
    >
      {/* Swipe Overlay */}
      <div 
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          backgroundColor: getOverlayColor(),
          transition: 'background-color 100ms ease-out'
        }}
      />
      
      {/* Particle Effects */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute pointer-events-none text-3xl"
          style={{
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%)`,
            animation: `particle-burst 0.8s ease-out forwards`,
            animationDelay: `${particle.delay}ms`,
            '--particle-x': `${particle.x}px`,
            '--particle-y': `${particle.y}px`,
            '--particle-rotation': `${particle.rotation}deg`
          }}
        >
          {particle.emoji}
        </div>
      ))}
      
      {/* Product Image/Emoji */}
      <div className="text-center mb-6">
        <div className="text-9xl mb-3">
          {image}
        </div>
      </div>

      {/* Product Name */}
      <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
        {name}
      </h2>

      {/* Product Description */}
      <p className="text-sm text-gray-500 text-center mb-3">
        {description}
      </p>

      {/* Category Badge */}
      <div className="flex justify-center mb-6">
        <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-medium ${getCategoryColor(category)}`}>
          {category}
        </span>
      </div>

      {/* Quantity Input Section */}
      <div className="mb-6">
        <label htmlFor={`quantity-${id}`} className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>
        <input
          id={`quantity-${id}`}
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition text-center text-lg font-semibold"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onSkip}
          className="flex-1 bg-gray-100 active:bg-gray-200 text-gray-700 font-medium py-4 px-4 rounded-2xl transition-colors duration-150"
        >
          Skip
        </button>
        <button
          onClick={onAdd}
          className="flex-1 bg-gray-900 active:bg-gray-800 text-white font-medium py-4 px-4 rounded-2xl transition-colors duration-150"
        >
          Add to List
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
