### **README: LERP Interactive Demo**

#### **Project Overview**
This project demonstrates the application of **Linear Interpolation (LERP)** to create smooth, responsive user interactions. It maps real-time mouse coordinates to dynamic visual styles (color and movement) to illustrate foundational **HCI (Human-Computer Interaction)** principles.

#### **How It Works**
* **Smoothing**: The `cursor-tracker` follows the mouse using LERP, moving a fraction of the distance (10%) per frame. This creates a fluid, organic "lag" effect rather than a robotic snap.
* **Dynamic Mapping**: 
    * **Mouse X**: Linearly interpolated to map the window width to a **Hue angle** (0–360°).
    * **Mouse Y**: Linearly interpolated to map the window height to **Saturation** (30%–100%).
* **Technical Stack**: HTML5, CSS3 (Custom Properties), and Vanilla JavaScript (`requestAnimationFrame`).

#### **Key HCI Concepts Applied**
* **Seamless Interaction**: Reduces visual friction through smooth motion.
* **Feedback**: Provides immediate, intuitive visual responses to user input.
* **Learnability**: The interface is self-evident; movement directly correlates to visual change without complex instructions.

#### **The LERP Formula**
```javascript
const lerp = (x, y, a) => x * (1 - a) + y * a;
```
* `x`: Current value
* `y`: Target value
* `a`: Interpolation factor (0.1 for 10% smoothing)
