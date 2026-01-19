import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategorySelector from './components/CategorySelector';
import PackageList from './components/PackageList';
import AddOnList from './components/AddOnList';
import OrderForm from './components/OrderForm';
import OrderSummary from './components/OrderSummary';
import { packagesData, addOnsData, listingMediaAddOns, listingMediaAdditionalServices } from './data/packages';

function App() {
    const [selectedCategory, setSelectedCategory] = useState('listing');
    const [selectedPackageId, setSelectedPackageId] = useState(null);
    const [selectedAddOns, setSelectedAddOns] = useState([]);
    const [formData, setFormData] = useState({
        address: '', city: '', state: '', zip: '', sqft: '', mls: '',
        name: '', email: '', phone: ''
    });

    const handleCategorySelect = (categoryId) => {
        if (selectedCategory !== categoryId) {
            setSelectedCategory(categoryId);
            setSelectedPackageId(null);
        } else {
            setSelectedCategory(null);
        }
    };

    const handlePackageSelect = (packageId) => {
        setSelectedPackageId(packageId === selectedPackageId ? null : packageId);
    };

    const handleAddOnToggle = (addOnId) => {
        setSelectedAddOns(prev => {
            if (prev.includes(addOnId)) {
                return prev.filter(id => id !== addOnId);
            } else {
                return [...prev, addOnId];
            }
        });
    };

    const handleFormChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const currentPackages = selectedCategory ? packagesData[selectedCategory] : [];
    const currentAddOns = selectedCategory === 'listing' 
        ? [...listingMediaAddOns, ...listingMediaAdditionalServices] 
        : addOnsData;

    // Computed data for summary
    const selectedPackageItem = useMemo(() => {
        if (!selectedCategory || !selectedPackageId) return null;
        return packagesData[selectedCategory]?.find(p => p.id === selectedPackageId);
    }, [selectedCategory, selectedPackageId]);

    const selectedAddOnItems = useMemo(() => {
        const addOnsToUse = selectedCategory === 'listing' 
            ? [...listingMediaAddOns, ...listingMediaAdditionalServices]
            : addOnsData;
        const allAddOns = addOnsToUse.flatMap(section => section.options || []);
        return allAddOns.filter(item => selectedAddOns.includes(item.id));
    }, [selectedAddOns, selectedCategory]);


    return (
        <div className="app-container">
            <Header />
            <CategorySelector
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {selectedCategory && (
                <div style={{ animation: 'fadeIn 0.5s ease' }}>
                    <h2 style={{ textAlign: 'center', margin: '3rem 0', textTransform: 'uppercase', letterSpacing: '2px' }}>
                        Select a Package
                    </h2>
                    <PackageList
                        packages={currentPackages}
                        selectedPackageId={selectedPackageId}
                        onSelectPackage={handlePackageSelect}
                    />

                    {selectedCategory === 'listing' && (
                        <>
                            <h2 style={{ textAlign: 'center', margin: '4rem 0 2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                                Customize Your Order
                            </h2>
                            <AddOnList
                                sections={currentAddOns}
                                selectedAddOns={selectedAddOns}
                                onToggleAddOn={handleAddOnToggle}
                            />
                        </>
                    )}

                    <OrderForm
                        formData={formData}
                        onChange={handleFormChange}
                    />
                </div>
            )}

            <OrderSummary
                packageItem={selectedPackageItem}
                addOnItems={selectedAddOnItems}
            />
        </div>
    );
}

export default App;
