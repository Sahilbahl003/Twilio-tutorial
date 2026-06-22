not like this 
right now thisis my repo

findCatalogueBrandsForDistributor(distributorId: number) {
  return this.withDbTryCatch("findCatalogueBrandsForDistributor", () =>
    prisma.productBrand.findMany({
      where: {
        owner_auth: { is: { status: "approved" } },
      },
      select: { id: true, name: true },
      orderBy: [{ name: "asc" }, { id: "asc" }],
    })
  );
}

which is great but it show all brands as normal i want that csv brands shows as normal but the brands where brands in selecet brand to request i want csv brand as normal but the brands whose sku not added by distributor of that brand should be disabled on that list dont be confuse i have two dropdown list in add sku brand lis it should show all brands as normal as it shows but the list in select brand to request in brand association page i want to show products whose sku not added as disabled how can i do it on i using states give steps there are two files how can i manage 

here i want everything normal 

<div>
            <Label>Brand</Label>
            <Select value={brandId} onChange={(e) => setBrandId(e.target.value)}>
              <option value="">No brand</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </Select>
          </div>


          but here i want to show brand disabled whose sku not added 

          <select
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
              disabled={discoveryState !== "ready"}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 disabled:opacity-60"
            >
              <option value="">Select Brand to Request</option>
              {selectableBrands.map((brand) => (
                <option key={brand.id} value={brand.id}>{brand.name}</option>
              ))}
            </select>






no i want same repository but i am saying on ui it sho different for different dropdown on add sku brand dropdown it show all but on select brand to request dopdown it show all brands but the brands which are not added with sku should be disabled on dropdown means i am not able to slect it but when i add that brand with a sku then on that slecte barnd to request dropdown i will become active and i will able to amke request to that brand





































