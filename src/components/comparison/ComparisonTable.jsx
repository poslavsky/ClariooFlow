import React from 'react';
import { comparisonCriteria, getVendorScore } from '../../data/mockComparison';

const ComparisonTable = ({ vendors }) => {
    // Group criteria by category
    const criteriaByCategory = comparisonCriteria.reduce((acc, curr) => {
        if (!acc[curr.category]) acc[curr.category] = [];
        acc[curr.category].push(curr);
        return acc;
    }, {});

    const renderScoreCell = (vendor, criterion) => {
        const score = getVendorScore(vendor.id, criterion.id);
        let colorClass = 'bg-gray-100 text-gray-500';
        if (score >= 9) colorClass = 'bg-green-100 text-green-700 font-bold';
        else if (score >= 7) colorClass = 'bg-blue-50 text-blue-700';
        else if (score >= 5) colorClass = 'bg-yellow-50 text-yellow-700';
        else if (score > 0) colorClass = 'bg-red-50 text-red-700';

        return (
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm ${colorClass} mx-auto`}>
                {score || '-'}
            </div>
        );
    };

    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="p-4 min-w-[200px] text-sm font-semibold text-gray-500">Criteria</th>
                        {vendors.map(v => (
                            <th key={v.id} className="p-4 min-w-[160px] text-center bg-white border-l border-gray-100">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xl overflow-hidden">
                                        {v.logo ? <img src={v.logo} alt={v.name} className="w-full h-full object-cover" /> : '🏢'}
                                    </div>
                                    <span className="text-sm font-bold text-gray-900">{v.name}</span>
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {Object.entries(criteriaByCategory).map(([category, items]) => (
                        <React.Fragment key={category}>
                            {/* Category Header Row */}
                            <tr className="bg-gray-50/50">
                                <td colSpan={vendors.length + 1} className="p-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    {category} Criteria
                                </td>
                            </tr>
                            {/* Criteria Rows */}
                            {items.map(criterion => (
                                <tr key={criterion.id} className="hover:bg-gray-50/30 transition-colors">
                                    <td className="p-4 text-sm text-gray-700 font-medium border-r border-gray-100">
                                        {criterion.name}
                                    </td>
                                    {vendors.map(v => (
                                        <td key={v.id} className="p-4 text-center border-l border-gray-100">
                                            {renderScoreCell(v, criterion)}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </React.Fragment>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ComparisonTable;
