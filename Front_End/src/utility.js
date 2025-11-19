const parseSpecifications = (specString) => {
    if (!specString || typeof specString !== 'string') return [];

    return specString.split(',').map(item => {
        const [key, value] = item.split(':');
        return {
            key: key?.trim() || '',
            value: value?.trim() || ''
        };
    });
};
