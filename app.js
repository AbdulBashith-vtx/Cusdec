const fields = {
  declRef: "",
  consignorName: "",
  consignorTin: "",
  consignorAddress: "",
  customsRef: "",
  forms: "",
  loadList: "",
  itemsCount: "",
  totalPackages: "",
  declarantSeq: "",
  manifestRef: "",

  consigneeName: "",
  consigneeTin: "",
  consigneeAddress: "",
  financialPerson: "",
  financialAddress: "",
  financialTin: "",

  cityLastConsignment: "",
  tradingCountry: "",
  valueDetails: "",
  cap: "",
  declarantName: "",
  declarantTin: "",
  consignorCountry: "",
  exportCountryCode: "",
  originCountry: "",
  destCountry: "",
  destCountryCode: "",

  carrier: "",
  flag: "",
  ctr: "",
  incoterms: "",
  voyageNoDate: "",
  currency: "",
  exchangeRate: "",
  natureTransaction: "",
  transportMode: "",
  inlandMode: "",
  portLoading: "",
  termsPayment: "",
  bankCode: "",
  lcNo: "",
  bankName: "",
  bankBranch: "",
  bankRef: "",
  officeEntry: "",
  locationGoods: "",

  marksNumbers: "",
  containerNos: "",
  itemNo: "",
  hsHeader: "",
  originCode: "",
  grossMass: "",
  preference: "",
  procedureCode: "",
  netMass: "",
  quota: "",
  previousDoc: "",
  uomQty1: "",
  uomQty2: "",
  uomQty3: "",
  itemPrice: "",
  vm: "",
  licenceNo: "",
  adjustment: "",
  valueNcy: "",
  ad: "",
  goodsDesc: "",

  tax1Type: "",
  tax1Base: "",
  tax1Rate: "",
  tax1Amount: "",
  tax1Mp: "",
  tax2Type: "",
  tax2Base: "",
  tax2Rate: "",
  tax2Amount: "",
  tax2Mp: "",
  tax3Type: "",
  tax3Base: "",
  tax3Rate: "",
  tax3Amount: "",
  tax3Mp: "",
  tax4Type: "",
  tax4Base: "",
  tax4Rate: "",
  tax4Amount: "",
  tax4Mp: "",
  taxTotalLabel: "",
  taxTotalBase: "",
  taxTotalRate: "",
  taxTotalAmount: "",
  taxTotalMp: "",

  acNumber: "",
  warehouse: "",
  modePayment: "",
  assessmentNumber: "",
  receiptNumber: "",
  guarantee: "",
  totalFees: "",
  totalDeclaration: "",
  assessmentDate: "",
  receiptDate: "",
  guaranteeDate: "",

  invoiceNo: "",
  currency2: "",
  invoiceAmount: "",
  invoiceDate: "",
  freight: "",
  insurance: "",
  otherCharges: "",

  declarantSignature: "",
  declarantId: "",
  declarationDate: "",
  declarationSubmittedBy: "",

  p2Declaration: "",
  p2Pages: "",
  p2Lists: "",
  p2Manifest: "",
  p2CustomsRef: "",
  p2OfficeDate: "",
  p2ConsigneeName: "",
  p2ConsigneeAddress: "",
  p2ConsigneeTin: "",
  p2Item2Marks: "",
  p2Item2No: "",
  p2Item2Hs: "",
  p2Item2Origin: "",
  p2Item2Gross: "",
  p2Item2Pref: "",
  p2Item2Proc: "",
  p2Item2Net: "",
  p2Item2Quota: "",
  p2Item2Prev: "",
  p2Item2Uom1: "",
  p2Item2Uom2: "",
  p2Item2Uom3: "",
  p2Item2Price: "",
  p2Item2Vm: "",
  p2Item2Licence: "",
  p2Item2Ad: "",
  p2Item2Adj: "",
  p2Item2Value: "",
  p2Item2Tax1Type: "",
  p2Item2Tax1Base: "",
  p2Item2Tax1Rate: "",
  p2Item2Tax1Amount: "",
  p2Item2Tax1Mp: "",
  p2Item2Tax2Type: "",
  p2Item2Tax2Base: "",
  p2Item2Tax2Rate: "",
  p2Item2Tax2Amount: "",
  p2Item2Tax2Mp: "",
  p2Item2Tax3Type: "",
  p2Item2Tax3Base: "",
  p2Item2Tax3Rate: "",
  p2Item2Tax3Amount: "",
  p2Item2Tax3Mp: "",
  p2Item2Tax4Type: "",
  p2Item2Tax4Base: "",
  p2Item2Tax4Rate: "",
  p2Item2Tax4Amount: "",
  p2Item2Tax4Mp: "",
  p2Item2TaxTotalLabel: "",
  p2Item2TaxTotalBase: "",
  p2Item2TaxTotalRate: "",
  p2Item2TaxTotalAmount: "",
  p2Item2TaxTotalMp: "",

  p2Item3Marks: "",
  p2Item3No: "",
  p2Item3Hs: "",
  p2Item3Origin: "",
  p2Item3Gross: "",
  p2Item3Pref: "",
  p2Item3Proc: "",
  p2Item3Net: "",
  p2Item3Quota: "",
  p2Item3Prev: "",
  p2Item3Uom1: "",
  p2Item3Uom2: "",
  p2Item3Uom3: "",
  p2Item3Price: "",
  p2Item3Vm: "",
  p2Item3Licence: "",
  p2Item3Ad: "",
  p2Item3Adj: "",
  p2Item3Value: "",
  p2Item3Tax1Type: "",
  p2Item3Tax1Base: "",
  p2Item3Tax1Rate: "",
  p2Item3Tax1Amount: "",
  p2Item3Tax1Mp: "",
  p2Item3Tax2Type: "",
  p2Item3Tax2Base: "",
  p2Item3Tax2Rate: "",
  p2Item3Tax2Amount: "",
  p2Item3Tax2Mp: "",
  p2Item3Tax3Type: "",
  p2Item3Tax3Base: "",
  p2Item3Tax3Rate: "",
  p2Item3Tax3Amount: "",
  p2Item3Tax3Mp: "",
  p2Item3Tax4Type: "",
  p2Item3Tax4Base: "",
  p2Item3Tax4Rate: "",
  p2Item3Tax4Amount: "",
  p2Item3Tax4Mp: "",
  p2Item3Tax5Type: "",
  p2Item3Tax5Base: "",
  p2Item3Tax5Rate: "",
  p2Item3Tax5Amount: "",
  p2Item3Tax5Mp: "",
  p2Item3TaxTotalLabel: "",
  p2Item3TaxTotalBase: "",
  p2Item3TaxTotalRate: "",
  p2Item3TaxTotalAmount: "",
  p2Item3TaxTotalMp: "",

  p2SummaryType1: "",
  p2SummaryBase1: "",
  p2SummaryRate1: "",
  p2SummaryAmount1: "",
  p2SummaryMp1: "",
  p2SummaryType2: "",
  p2SummaryBase2: "",
  p2SummaryRate2: "",
  p2SummaryAmount2: "",
  p2SummaryMp2: "",
  p2SummaryType3: "",
  p2SummaryBase3: "",
  p2SummaryRate3: "",
  p2SummaryAmount3: "",
  p2SummaryMp3: "",
  p2SummaryType4: "",
  p2SummaryBase4: "",
  p2SummaryRate4: "",
  p2SummaryAmount4: "",
  p2SummaryMp4: "",
  p2SummaryType5: "",
  p2SummaryBase5: "",
  p2SummaryRate5: "",
  p2SummaryAmount5: "",
  p2SummaryMp5: "",
  p2SummaryType6: "",
  p2SummaryBase6: "",
  p2SummaryRate6: "",
  p2SummaryAmount6: "",
  p2SummaryMp6: "",
  p2SummaryType7: "",
  p2SummaryBase7: "",
  p2SummaryRate7: "",
  p2SummaryAmount7: "",
  p2SummaryMp7: "",
  p2SummaryTotalLabel: "",
  p2SummaryTotalBase: "",
  p2SummaryTotalRate: "",
  p2SummaryTotalAmount: "",
  p2SummaryTotalMp: "",

  p2Signature: "",
  p2SignatureDate: "",
  p2JobNo: "",
  p2OriginSl: "",
};

const itemDefaults = () => ({
  hsCode: "",
  description: "",
  quantity: "",
  uom: "",
  unitPrice: "",
  lineValue: "",
});

const itemContainer = document.getElementById("itemsTable");
const totalValueEl = document.getElementById("totalValueDisplay");
const validationList = document.getElementById("validationList");

const loadBtn = document.getElementById("btnSample");
const validateBtn = document.getElementById("btnValidate");
const resetBtn = document.getElementById("btnReset");
const downloadMenuBtn = document.getElementById("btnDownloadMenu");
const downloadMenu = document.getElementById("downloadMenu");
const downloadPdfBtn = document.getElementById("btnDownloadPdf");
const downloadBtn = document.getElementById("btnDownload");
const itemsCsvBtn = document.getElementById("btnItemsCsv");
const addItemBtn = document.getElementById("btnAddItem");
const downloadXmlBtn = document.getElementById("btnDownloadXml");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const tabBar = document.querySelector(".tab-bar");
const addPageTabBtn = document.getElementById("btnAddPageTab");
const validationBar = document.querySelector(".validation-bar");
const addValidationBtn = document.getElementById("btnAddValidation");
const pagesRoot = document.querySelector(".pages");
const validationPanel = document.querySelector(".panel");

const storageKey = "cusdecDraft";
const continuationConfigs = [
  { pageId: "page2", prefix: "p2", itemPrefixes: ["p2Item2", "p2Item3"], summaryPrefix: "p2Summary" },
];
let nextContinuationIndex = 3;

let validationIndex = 1;
let activeValidationId = "v1";
const validations = [
  {
    id: "v1",
    label: "Validation 1",
    data: null,
    continuationCount: continuationConfigs.length,
    activePageId: "page1",
  },
];

const IM4_TEMPLATE_XML = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<ASYCUDA>
<Export_release>
<Date_of_exit/>
<Time_of_exit/>
<Actual_office_of_exit_code>
<null/>
</Actual_office_of_exit_code>
<Actual_office_of_exit_name>
<null/>
</Actual_office_of_exit_name>
<Exit_reference>
<null/>
</Exit_reference>
<Comments>
<null/>
</Comments>
</Export_release>
<Assessment_notice>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
<Item_tax_total/>
</Assessment_notice>
<Global_taxes>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
<Global_tax_item/>
</Global_taxes>
<Property>
<Sad_flow>I</Sad_flow>
<Forms>
<Number_of_the_form>1</Number_of_the_form>
<Total_number_of_forms>1</Total_number_of_forms>
</Forms>
<Nbers>
<Number_of_loading_lists/>
<Total_number_of_items>1</Total_number_of_items>
<Total_number_of_packages/>
</Nbers>
<Place_of_declaration>
<null/>
</Place_of_declaration>
<Date_of_declaration/>
<Selected_page>1</Selected_page>
</Property>
<Identification>
<Office_segment>
<Customs_clearance_office_code/>
<Customs_Clearance_office_name/>
</Office_segment>
<Type>
<Type_of_declaration>IM</Type_of_declaration>
<Declaration_gen_procedure_code>4</Declaration_gen_procedure_code>
<Type_of_transit_document>
<null/>
</Type_of_transit_document>
</Type>
<Manifest_reference_number/>
<Registration>
<Serial_number>
<null/>
</Serial_number>
<Number/>
<Date/>
</Registration>
<Assessment>
<Serial_number>
<null/>
</Serial_number>
<Number/>
<Date/>
</Assessment>
<receipt>
<Serial_number>
<null/>
</Serial_number>
<Number/>
<Date/>
</receipt>
</Identification>
<Traders>
<Exporter>
<Exporter_code/>
<Exporter_name/>
</Exporter>
<Consignee>
<Consignee_code/>
<Consignee_name/>
</Consignee>
<Financial>
<Financial_code/>
<Financial_name/>
</Financial>
</Traders>
<Declarant>
<Declarant_code/>
<Declarant_name/>
<Declarant_representative>
<null/>
</Declarant_representative>
<Reference>
<Number/>
</Reference>
</Declarant>
<General_information>
<Country>
<Country_first_destination/>
<Trading_country/>
<Export>
<Export_country_code/>
<Export_country_name/>
<Export_country_region/>
</Export>
<Destination>
<Destination_country_code/>
<Destination_country_name/>
<Destination_country_region/>
</Destination>
<Country_of_origin_name/>
</Country>
<Value_details/>
<CAP/>
<Additional_information>
<null/>
</Additional_information>
<Comments_free_text>
<null/>
</Comments_free_text>
</General_information>
<Transport>
<Means_of_transport>
<Departure_arrival_information>
<Identity/>
<Nationality/>
</Departure_arrival_information>
<Border_information>
<Identity/>
<Nationality/>
<Mode/>
</Border_information>
<Inland_mode_of_transport>
<null/>
</Inland_mode_of_transport>
</Means_of_transport>
<Container_flag>false</Container_flag>
<Delivery_terms>
<Code/>
<Place/>
<Situation/>
</Delivery_terms>
<Border_office>
<Code/>
<Name/>
</Border_office>
<Place_of_loading>
<Code/>
<Name/>
<Country>
<null/>
</Country>
</Place_of_loading>
<Location_of_goods/>
</Transport>
<Financial>
<Financial_transaction>
<code1>
<null/>
</code1>
<code2>
<null/>
</code2>
</Financial_transaction>
<Bank>
<Code>
<null/>
</Code>
<Name>
<null/>
</Name>
<Branch/>
<Reference/>
</Bank>
<Terms>
<Code/>
<Description/>
</Terms>
<Total_invoice/>
<Deffered_payment_reference/>
<Mode_of_payment/>
<Amounts>
<Total_manual_taxes/>
<Global_taxes>0.0</Global_taxes>
<Totals_taxes/>
</Amounts>
<Guarantee>
<Name>
<null/>
</Name>
<Amount>0.0</Amount>
<Date/>
<Excluded_country>
<Code>
<null/>
</Code>
<Name>
<null/>
</Name>
</Excluded_country>
</Guarantee>
</Financial>
<Warehouse>
<Identification/>
<Delay/>
</Warehouse>
<Transit>
<Principal>
<Code>
<null/>
</Code>
<Name>
<null/>
</Name>
<Representative>
<null/>
</Representative>
</Principal>
<Signature>
<Place>
<null/>
</Place>
<Date/>
</Signature>
<Destination>
<Office>
<null/>
</Office>
<Country>
<null/>
</Country>
</Destination>
<Seals>
<Number/>
<Identity>
<null/>
</Identity>
</Seals>
<Result_of_control/>
<Time_limit/>
<Officer_name>
<null/>
</Officer_name>
</Transit>
<Valuation>
<Calculation_working_mode>0</Calculation_working_mode>
<Weight>
<Gross_weight/>
</Weight>
<Total_cost/>
<Total_CIF/>
<Gs_Invoice>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name/>
<Currency_rate/>
</Gs_Invoice>
<Gs_external_freight>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</Gs_external_freight>
<Gs_internal_freight>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</Gs_internal_freight>
<Gs_insurance>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name/>
<Currency_rate/>
</Gs_insurance>
<Gs_other_cost>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name/>
<Currency_rate/>
</Gs_other_cost>
<Gs_deduction>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</Gs_deduction>
<Total>
<Total_invoice/>
<Total_weight/>
</Total>
</Valuation>
<Item>
<Packages>
<Number_of_packages/>
<Marks1_of_packages/>
<Marks2_of_packages/>
<Kind_of_packages_code/>
<Kind_of_packages_name/>
</Packages>
<IncoTerms>
<Code/>
<Place/>
</IncoTerms>
<Tarification>
<Tarification_data>
<null/>
</Tarification_data>
<HScode>
<Commodity_code/>
<Precision_1/>
<Precision_2>
<null/>
</Precision_2>
<Precision_3>
<null/>
</Precision_3>
<Precision_4/>
</HScode>
<Preference_code/>
<Extended_customs_procedure/>
<National_customs_procedure/>
<Quota_code>
<null/>
</Quota_code>
<Quota>
<QuotaCode/>
<QuotaId/>
<QuotaItem>
<ItmNbr/>
</QuotaItem>
</Quota>
<Supplementary_unit>
<Suppplementary_unit_code/>
<Suppplementary_unit_name/>
<Suppplementary_unit_quantity/>
</Supplementary_unit>
<Supplementary_unit>
<Suppplementary_unit_code>
<null/>
</Suppplementary_unit_code>
<Suppplementary_unit_name/>
<Suppplementary_unit_quantity/>
</Supplementary_unit>
<Supplementary_unit>
<Suppplementary_unit_code>
<null/>
</Suppplementary_unit_code>
<Suppplementary_unit_name/>
<Suppplementary_unit_quantity/>
</Supplementary_unit>
<Item_price/>
<Valuation_method_code/>
<Value_item/>
<Attached_doc_item/>
<A.I._code>
<null/>
</A.I._code>
</Tarification>
<write_off_unit>
<write_off_unit_code>
<null/>
</write_off_unit_code>
<write_off_unit_qty/>
</write_off_unit>
<Goods_description>
<Country_of_origin_code/>
<Country_of_origin_region/>
<Description_of_goods/>
<Commercial_Description/>
</Goods_description>
<Previous_doc>
<Summary_declaration/>
<Summary_declaration_sl/>
<Previous_document_reference/>
<Previous_warehouse_code>
<null/>
</Previous_warehouse_code>
</Previous_doc>
<Licence_number/>
<Amount_deducted_from_licence/>
<Quantity_deducted_from_licence/>
<Free_text_1/>
<Free_text_2/>
<Taxation>
<Item_taxes_amount/>
<Item_taxes_guaranted_amount/>
<Item_taxes_mode_of_payment>1</Item_taxes_mode_of_payment>
<Counter_of_normal_mode_of_payment/>
<Displayed_item_taxes_amount/>
<Taxation_line>
<Duty_tax_code/>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP/>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
<Taxation_line>
<Duty_tax_code>
<null/>
</Duty_tax_code>
<Duty_tax_Base/>
<Duty_tax_rate/>
<Duty_tax_amount/>
<Duty_tax_MP>
<null/>
</Duty_tax_MP>
<Duty_tax_Type_of_calculation>
<null/>
</Duty_tax_Type_of_calculation>
</Taxation_line>
</Taxation>
<Valuation_item>
<Weight_itm>
<Gross_weight_itm/>
<Net_weight_itm/>
</Weight_itm>
<Total_cost_itm/>
<Total_CIF_itm/>
<Rate_of_adjustement/>
<Statistical_value/>
<Alpha_coeficient_of_apportionment/>
<Item_Invoice>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name>
<null/>
</Currency_name>
<Currency_rate/>
</Item_Invoice>
<item_external_freight>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</item_external_freight>
<item_internal_freight>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</item_internal_freight>
<item_insurance>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name/>
<Currency_rate/>
</item_insurance>
<item_other_cost>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code/>
<Currency_name/>
<Currency_rate/>
</item_other_cost>
<item_deduction>
<Amount_national_currency/>
<Amount_foreign_currency/>
<Currency_code>
<null/>
</Currency_code>
<Currency_name/>
<Currency_rate/>
</item_deduction>
<Market_valuer>
<Rate/>
<Currency_code>
<null/>
</Currency_code>
<Currency_amount/>
<Basis_description>
<null/>
</Basis_description>
<Basis_amount/>
</Market_valuer>
</Valuation_item>
</Item>
</ASYCUDA>`;

function getInput(id) {
  return document.getElementById(id);
}

function readFormValues() {
  const data = {};
  Object.keys(fields).forEach((key) => {
    const input = getInput(key);
    data[key] = input ? input.value.trim() : "";
  });
  data.items = readItems();
  data.totals = calculateTotals(data.items, data);
  data.generatedAt = new Date().toISOString();
  data.note = "Draft only - confirm ASYCUDA World schema before submission.";
  return data;
}

function writeFormValues(data) {
  Object.keys(fields).forEach((key) => {
    const input = getInput(key);
    if (!input) return;
    input.value = data[key] || "";
  });
  resetItems();
  (data.items || []).forEach(addItemRow);
  recalcAll();
}

function addItemRow(prefill = {}) {
  const row = document.createElement("div");
  row.className = "items-row";

  const fieldsList = [
    { key: "hsCode", placeholder: "8471.30" },
    { key: "description", placeholder: "Goods description" },
    { key: "quantity", placeholder: "10", type: "number" },
    { key: "uom", placeholder: "PCS" },
    { key: "unitPrice", placeholder: "450.00", type: "number" },
    { key: "lineValue", placeholder: "4500.00", type: "number", readonly: true },
  ];

  fieldsList.forEach((field) => {
    const input = document.createElement("input");
    input.placeholder = field.placeholder;
    input.type = field.type || "text";
    input.value = prefill[field.key] || "";
    if (field.key === "hsCode") {
      input.setAttribute("list", "hsCodes");
    }
    if (field.readonly) {
      input.readOnly = true;
    }
    input.dataset.key = field.key;
    input.addEventListener("input", () => {
      if (field.key === "quantity" || field.key === "unitPrice") {
        updateLineValue(row);
      }
      recalcAll();
      persistDraft();
    });
    row.appendChild(input);
  });

  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.className = "remove";
  remove.addEventListener("click", () => {
    row.remove();
    recalcAll();
    persistDraft();
  });
  row.appendChild(remove);

  itemContainer.appendChild(row);
  updateLineValue(row);
}

function resetItems() {
  const rows = Array.from(itemContainer.querySelectorAll(".items-row"));
  rows.forEach((row, index) => {
    if (index === 0 && row.classList.contains("header")) return;
    row.remove();
  });
}

function resetActivePage() {
  const activeTab = tabBar.querySelector(".tab.active");
  const targetId = activeTab ? activeTab.dataset.target : "page1";
  const pageEl = document.getElementById(targetId);
  if (!pageEl) return;
  const inputs = Array.from(pageEl.querySelectorAll("input"));
  inputs.forEach((input) => {
    if (input.hasAttribute("readonly")) return;
    input.value = "";
  });
  validationList.innerHTML = "";
  recalcAll();
  persistDraft();
}

function toggleDownloadMenu(forceState) {
  if (!downloadMenu) return;
  const shouldOpen =
    typeof forceState === "boolean" ? forceState : downloadMenu.classList.contains("hidden");
  downloadMenu.classList.toggle("hidden", !shouldOpen);
}

function getValidation(id) {
  return validations.find((validation) => validation.id === id);
}

function updateValidationTabStates() {
  if (!validationBar) return;
  const tabs = Array.from(validationBar.querySelectorAll(".validation-tab"));
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.validation === activeValidationId);
  });
}

function ensureContinuationCount(count) {
  const desired = Math.max(1, Number(count) || 1);
  removeExtraContinuationPages();
  while (continuationConfigs.length < desired) {
    addContinuationPage();
  }
}

function captureActiveValidationState() {
  const current = getValidation(activeValidationId);
  if (!current) return;
  current.data = readFormValues();
  current.continuationCount = continuationConfigs.length;
  const activeTab = tabBar.querySelector(".tab.active");
  current.activePageId = activeTab ? activeTab.dataset.target : "page1";
}

function loadValidation(validation) {
  if (!validation) return;
  ensureContinuationCount(validation.continuationCount);
  writeFormValues(validation.data || {});
  const hasItems = validation.data && Array.isArray(validation.data.items) && validation.data.items.length;
  if (!hasItems) {
    resetItems();
    addItemRow();
  }
  const targetId = validation.activePageId || "page1";
  if (document.getElementById(targetId)) {
    showPage(targetId);
  } else {
    showPage("page1");
  }
}

function addValidationTab(validation) {
  if (!validationBar || !validation) return;
  const btn = document.createElement("button");
  btn.className = "validation-tab";
  btn.dataset.validation = validation.id;
  const labelSpan = document.createElement("span");
  labelSpan.className = "tab-label";
  labelSpan.textContent = validation.label;
  const close = document.createElement("span");
  close.className = "tab-close";
  close.setAttribute("role", "button");
  close.setAttribute("aria-label", `Close ${validation.label}`);
  close.textContent = "×";
  btn.appendChild(labelSpan);
  btn.appendChild(close);
  validationBar.insertBefore(btn, addValidationBtn);
}

function addValidation() {
  captureActiveValidationState();
  validationIndex += 1;
  const id = `v${validationIndex}`;
  const validation = {
    id,
    label: `Validation ${validationIndex}`,
    data: null,
    continuationCount: 1,
    activePageId: "page1",
  };
  validations.push(validation);
  addValidationTab(validation);
  activeValidationId = id;
  updateValidationTabStates();
  loadValidation(validation);
}

function removeValidation(id) {
  if (validations.length <= 1) return;
  const idx = validations.findIndex((validation) => validation.id === id);
  if (idx === -1) return;
  validations.splice(idx, 1);
  const tab = validationBar?.querySelector(`.validation-tab[data-validation="${id}"]`);
  if (tab) tab.remove();
  if (activeValidationId === id) {
    const fallback = validations[Math.max(0, idx - 1)] || validations[0];
    activeValidationId = fallback.id;
    updateValidationTabStates();
    loadValidation(fallback);
  }
}

function setActiveValidation(id) {
  if (activeValidationId === id) return;
  captureActiveValidationState();
  activeValidationId = id;
  updateValidationTabStates();
  loadValidation(getValidation(id));
}

function setActiveTab(targetId) {
  const tabs = Array.from(tabBar.querySelectorAll(".tab"));
  tabs.forEach((btn) => {
    const isActive = btn.dataset.target === targetId;
    btn.classList.toggle("active", isActive);
  });
}

function showPage(targetId) {
  page1.classList.toggle("hidden", targetId !== "page1");
  continuationConfigs.forEach((cfg) => {
    const pageEl = document.getElementById(cfg.pageId);
    if (pageEl) pageEl.classList.toggle("hidden", cfg.pageId !== targetId);
  });
  setActiveTab(targetId);
  const target = document.getElementById(targetId);
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

function toRoman(num) {
  const map = [
    { value: 1000, numeral: "M" },
    { value: 900, numeral: "CM" },
    { value: 500, numeral: "D" },
    { value: 400, numeral: "CD" },
    { value: 100, numeral: "C" },
    { value: 90, numeral: "XC" },
    { value: 50, numeral: "L" },
    { value: 40, numeral: "XL" },
    { value: 10, numeral: "X" },
    { value: 9, numeral: "IX" },
    { value: 5, numeral: "V" },
    { value: 4, numeral: "IV" },
    { value: 1, numeral: "I" },
  ];
  let result = "";
  let remaining = Math.max(1, Math.floor(num));
  map.forEach((entry) => {
    while (remaining >= entry.value) {
      result += entry.numeral;
      remaining -= entry.value;
    }
  });
  return result;
}

function renumberContinuationDisplays() {
  continuationConfigs.forEach((cfg, index) => {
    const displayNum = index + 2;
    const tab = tabBar.querySelector(`.tab[data-target="${cfg.pageId}"]`);
    if (tab) {
      const label = tab.querySelector(".tab-label");
      if (label) label.textContent = `CUSDEC ${toRoman(displayNum)}`;
      const close = tab.querySelector(".tab-close");
      if (close) close.setAttribute("aria-label", `Close CUSDEC ${toRoman(displayNum)}`);
    }
    const pageEl = document.getElementById(cfg.pageId);
    const heading = pageEl ? pageEl.querySelector("h1") : null;
    if (heading) {
      heading.textContent = `CUSDEC ${toRoman(displayNum)}`;
    }
  });
}

function registerDynamicFields(container) {
  const inputs = Array.from(container.querySelectorAll("input[id]"));
  inputs.forEach((input) => {
    if (!(input.id in fields)) {
      fields[input.id] = "";
    }
    input.addEventListener("input", () => {
      recalcAll();
      persistDraft();
    });
  });
}

function addTabButton(label, targetId) {
  const btn = document.createElement("button");
  btn.className = "tab";
  btn.dataset.target = targetId;
  const labelSpan = document.createElement("span");
  labelSpan.className = "tab-label";
  labelSpan.textContent = label;
  const close = document.createElement("span");
  close.className = "tab-close";
  close.setAttribute("role", "button");
  close.setAttribute("aria-label", `Close ${label}`);
  close.textContent = "×";
  btn.appendChild(labelSpan);
  btn.appendChild(close);
  if (addPageTabBtn && addPageTabBtn.parentElement === tabBar) {
    tabBar.insertBefore(btn, addPageTabBtn);
  } else {
    tabBar.appendChild(btn);
  }
}

function updateContinuationPageClone(clone, pageId, prefix, displayNumber) {
  clone.id = pageId;
  clone.classList.add("hidden");
  const heading = clone.querySelector("h1");
  if (heading) {
    heading.textContent = `CUSDEC ${toRoman(displayNumber)}`;
  }
  const inputs = Array.from(clone.querySelectorAll("input[id]"));
  inputs.forEach((input) => {
    input.value = "";
    input.id = input.id.replace(/^p2/, prefix);
  });
}

function addContinuationPage() {
  const pageNumber = nextContinuationIndex;
  const displayNumber = continuationConfigs.length + 2;
  const pageId = `page${pageNumber}`;
  const prefix = `p${pageNumber}`;
  const clone = page2.cloneNode(true);
  updateContinuationPageClone(clone, pageId, prefix, displayNumber);
  pagesRoot.insertBefore(clone, validationPanel);
  registerDynamicFields(clone);
  continuationConfigs.push({
    pageId,
    prefix,
    itemPrefixes: [`${prefix}Item2`, `${prefix}Item3`],
    summaryPrefix: `${prefix}Summary`,
  });
  addTabButton(`CUSDEC ${toRoman(displayNumber)}`, pageId);
  nextContinuationIndex += 1;
  renumberContinuationDisplays();
  showPage(`page${pageNumber}`);
}

function removeExtraContinuationPages() {
  continuationConfigs.slice(1).forEach((cfg) => {
    const pageEl = document.getElementById(cfg.pageId);
    if (pageEl) pageEl.remove();
    const tab = tabBar.querySelector(`.tab[data-target="${cfg.pageId}"]`);
    if (tab) tab.remove();
  });
  continuationConfigs.splice(1);
  nextContinuationIndex = 3;
  renumberContinuationDisplays();
}

function readItems() {
  const rows = Array.from(itemContainer.querySelectorAll(".items-row"));
  return rows
    .filter((row) => !row.classList.contains("header"))
    .map((row) => {
      const inputs = Array.from(row.querySelectorAll("input"));
      const item = itemDefaults();
      inputs.forEach((input) => {
        item[input.dataset.key] = input.value.trim();
      });
      return item;
    });
}

function updateLineValue(row) {
  const qty = parseFloat(row.querySelector("input[data-key='quantity']").value || "0");
  const unit = parseFloat(row.querySelector("input[data-key='unitPrice']").value || "0");
  const line = qty * unit;
  row.querySelector("input[data-key='lineValue']").value =
    line > 0 ? line.toFixed(2) : "";
}

function calculateTotals(items, data) {
  const totalItems = items.reduce((sum, item) => {
    const value = parseFloat(item.lineValue || "0");
    return sum + value;
  }, 0);
  const freight = parseFloat(data.freight || "0");
  const insurance = parseFloat(data.insurance || "0");
  const other = parseFloat(data.otherCharges || "0");
  const total = totalItems + freight + insurance + other;
  return {
    itemsValue: totalItems.toFixed(2),
    freight: freight.toFixed(2),
    insurance: insurance.toFixed(2),
    otherCharges: other.toFixed(2),
    totalValue: total.toFixed(2),
  };
}

function updateTotals() {
  const data = readFormValues();
  if (totalValueEl) {
    totalValueEl.value = data.totals.totalValue;
  }
}

function parseNumber(value) {
  const cleaned = String(value ?? "")
    .replace(/,/g, "")
    .replace(/\s+/g, "")
    .trim();
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

function parseRate(value) {
  const raw = String(value ?? "").trim();
  if (!raw) return 0;
  const hasPercent = raw.includes("%");
  const cleaned = raw.replace(/%/g, "");
  const num = parseNumber(cleaned);
  if (num === 0) return 0;
  if (hasPercent) return num / 100;
  if (num > 1) return num / 100;
  return num;
}

function setInputValue(id, value) {
  const el = getInput(id);
  if (!el) return;
  el.value = value;
}

function updateTaxRow(baseId, rateId, amountId) {
  const baseEl = getInput(baseId);
  const rateEl = getInput(rateId);
  const amountEl = getInput(amountId);
  if (!baseEl || !rateEl || !amountEl) return;

  const baseRaw = baseEl.value;
  const rateRaw = rateEl.value;
  const base = parseNumber(baseRaw);
  const rate = parseRate(rateRaw);
  const hasInput = baseRaw.trim() !== "" || rateRaw.trim() !== "";
  const amount = base * rate;

  if (!hasInput) {
    amountEl.value = "";
    return;
  }
  amountEl.value = amount.toFixed(2);
}

function updateTaxTotals(rowIds, totalBaseId, totalAmountId) {
  let baseSum = 0;
  let amountSum = 0;
  rowIds.forEach(({ baseId, amountId }) => {
    const baseEl = getInput(baseId);
    const amountEl = getInput(amountId);
    baseSum += parseNumber(baseEl ? baseEl.value : "");
    amountSum += parseNumber(amountEl ? amountEl.value : "");
  });
  if (totalBaseId) setInputValue(totalBaseId, baseSum ? baseSum.toFixed(2) : "");
  if (totalAmountId) setInputValue(totalAmountId, amountSum ? amountSum.toFixed(2) : "");
}

function updatePage1Taxes() {
  const rows = [
    { baseId: "tax1Base", rateId: "tax1Rate", amountId: "tax1Amount" },
    { baseId: "tax2Base", rateId: "tax2Rate", amountId: "tax2Amount" },
    { baseId: "tax3Base", rateId: "tax3Rate", amountId: "tax3Amount" },
    { baseId: "tax4Base", rateId: "tax4Rate", amountId: "tax4Amount" },
  ];
  rows.forEach((row) => updateTaxRow(row.baseId, row.rateId, row.amountId));
  updateTaxTotals(
    rows.map((r) => ({ baseId: r.baseId, amountId: r.amountId })),
    "taxTotalBase",
    "taxTotalAmount"
  );
}

function updatePage2ItemTaxes(prefix, count) {
  const rows = [];
  for (let i = 1; i <= count; i += 1) {
    rows.push({
      baseId: `${prefix}Tax${i}Base`,
      rateId: `${prefix}Tax${i}Rate`,
      amountId: `${prefix}Tax${i}Amount`,
    });
  }
  rows.forEach((row) => updateTaxRow(row.baseId, row.rateId, row.amountId));
  updateTaxTotals(
    rows.map((r) => ({ baseId: r.baseId, amountId: r.amountId })),
    `${prefix}TaxTotalBase`,
    `${prefix}TaxTotalAmount`
  );
}

function updateSummaryTaxesFor(summaryPrefix, itemTaxPrefixes) {
  const itemTaxRows = itemTaxPrefixes.map((prefix) => ({
    type: getInput(`${prefix}Type`)?.value.trim() || "",
    base: parseNumber(getInput(`${prefix}Base`)?.value || ""),
    amount: parseNumber(getInput(`${prefix}Amount`)?.value || ""),
  }));

  const summaryRows = Array.from({ length: 7 }, (_, idx) => {
    const i = idx + 1;
    return {
      typeId: `${summaryPrefix}Type${i}`,
      baseId: `${summaryPrefix}Base${i}`,
      amountId: `${summaryPrefix}Amount${i}`,
    };
  });

  let totalBase = 0;
  let totalAmount = 0;

  summaryRows.forEach((row) => {
    const type = getInput(row.typeId)?.value.trim();
    if (!type) {
      setInputValue(row.baseId, "");
      setInputValue(row.amountId, "");
      return;
    }
    const matches = itemTaxRows.filter((r) => r.type.toLowerCase() === type.toLowerCase());
    const baseSum = matches.reduce((sum, r) => sum + r.base, 0);
    const amountSum = matches.reduce((sum, r) => sum + r.amount, 0);
    setInputValue(row.baseId, baseSum ? baseSum.toFixed(2) : "");
    setInputValue(row.amountId, amountSum ? amountSum.toFixed(2) : "");
    totalBase += baseSum;
    totalAmount += amountSum;
  });

  setInputValue(`${summaryPrefix}TotalBase`, totalBase ? totalBase.toFixed(2) : "");
  setInputValue(`${summaryPrefix}TotalAmount`, totalAmount ? totalAmount.toFixed(2) : "");
}

function updateSummaryTaxes() {
  continuationConfigs.forEach((cfg) => {
    const itemTaxPrefixes = [
      `${cfg.itemPrefixes[0]}Tax1`,
      `${cfg.itemPrefixes[0]}Tax2`,
      `${cfg.itemPrefixes[0]}Tax3`,
      `${cfg.itemPrefixes[0]}Tax4`,
      `${cfg.itemPrefixes[1]}Tax1`,
      `${cfg.itemPrefixes[1]}Tax2`,
      `${cfg.itemPrefixes[1]}Tax3`,
      `${cfg.itemPrefixes[1]}Tax4`,
      `${cfg.itemPrefixes[1]}Tax5`,
    ];
    updateSummaryTaxesFor(cfg.summaryPrefix, itemTaxPrefixes);
  });
}

function recalcAll() {
  updateTotals();
  updatePage1Taxes();
  continuationConfigs.forEach((cfg) => {
    updatePage2ItemTaxes(cfg.itemPrefixes[0], 4);
    updatePage2ItemTaxes(cfg.itemPrefixes[1], 5);
  });
  updateSummaryTaxes();
}

function validate(data) {
  const issues = [];

  if (!data.consignorName) issues.push("Exporter name is required.");
  if (!data.consigneeName) issues.push("Consignee name is required.");
  if (!data.invoiceNo) issues.push("Invoice number is required.");
  if (!data.invoiceDate) issues.push("Invoice date is required.");
  if (!data.currency) issues.push("Currency is required.");
  if (!data.items.length) issues.push("At least one item is required.");

  data.items.forEach((item, index) => {
    const label = `Item ${index + 1}`;
    if (!item.hsCode) issues.push(`${label}: HS code is required.`);
    if (!item.description) issues.push(`${label}: description is required.`);
    if (!item.quantity) issues.push(`${label}: quantity is required.`);
    if (!item.unitPrice) issues.push(`${label}: unit price is required.`);
  });

  return issues;
}

function renderValidation(issues) {
  validationList.innerHTML = "";
  if (!issues.length) {
    const li = document.createElement("li");
    li.textContent = "All required fields look complete.";
    li.className = "ok";
    validationList.appendChild(li);
    return;
  }
  issues.forEach((issue) => {
    const li = document.createElement("li");
    li.textContent = issue;
    li.className = "bad";
    validationList.appendChild(li);
  });
}

function download(filename, contents) {
  const blob = new Blob([contents], { type: "application/octet-stream" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function setXmlValue(doc, selector, value) {
  const el = doc.querySelector(selector);
  if (!el) return;
  el.textContent = value ?? "";
}

function buildIm4Xml(data) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(IM4_TEMPLATE_XML, "application/xml");
  const item = data.items[0] || {};

  const totalItems = parseNumber(data.totals.itemsValue);
  const totalValue = parseNumber(data.totals.totalValue);
  const totalPackages = data.totalPackages || "";
  const totalItemsCount = data.items.length ? String(data.items.length) : data.itemsCount || "";

  setXmlValue(xmlDoc, "Property > Nbers > Number_of_loading_lists", data.loadList);
  setXmlValue(xmlDoc, "Property > Nbers > Total_number_of_items", totalItemsCount);
  setXmlValue(xmlDoc, "Property > Nbers > Total_number_of_packages", totalPackages);
  setXmlValue(xmlDoc, "Property > Date_of_declaration", data.declarationDate);

  setXmlValue(xmlDoc, "Identification > Office_segment > Customs_clearance_office_code", data.officeEntry || data.officeCode);
  setXmlValue(xmlDoc, "Identification > Manifest_reference_number", data.manifestRef);
  setXmlValue(xmlDoc, "Identification > Type > Declaration_gen_procedure_code", "4");
  setXmlValue(xmlDoc, "Identification > Type > Type_of_declaration", "IM");

  setXmlValue(xmlDoc, "Traders > Exporter > Exporter_code", data.consignorTin);
  setXmlValue(
    xmlDoc,
    "Traders > Exporter > Exporter_name",
    [data.consignorName, data.consignorAddress, data.consignorCountry].filter(Boolean).join("\n")
  );
  setXmlValue(xmlDoc, "Traders > Consignee > Consignee_code", data.consigneeTin);
  setXmlValue(
    xmlDoc,
    "Traders > Consignee > Consignee_name",
    [data.consigneeName, data.consigneeAddress].filter(Boolean).join("\n")
  );
  setXmlValue(xmlDoc, "Traders > Financial > Financial_code", data.financialTin);
  setXmlValue(xmlDoc, "Traders > Financial > Financial_name", data.financialPerson);

  setXmlValue(xmlDoc, "Declarant > Declarant_code", data.declarantTin);
  setXmlValue(xmlDoc, "Declarant > Declarant_name", data.declarantName);

  setXmlValue(xmlDoc, "General_information > Country > Trading_country", data.tradingCountry);
  setXmlValue(xmlDoc, "General_information > Country > Export > Export_country_code", data.consignorCountry);
  setXmlValue(xmlDoc, "General_information > Country > Export > Export_country_name", data.consignorCountry);
  setXmlValue(xmlDoc, "General_information > Country > Destination > Destination_country_code", data.destCountry);
  setXmlValue(xmlDoc, "General_information > Country > Destination > Destination_country_name", data.destCountry);
  setXmlValue(xmlDoc, "General_information > Country > Country_of_origin_name", data.originCountry);
  setXmlValue(xmlDoc, "General_information > Value_details", data.valueDetails);
  setXmlValue(xmlDoc, "General_information > CAP", data.cap);

  setXmlValue(xmlDoc, "Transport > Means_of_transport > Departure_arrival_information > Identity", data.voyageNoDate || data.carrier);
  setXmlValue(xmlDoc, "Transport > Means_of_transport > Border_information > Mode", data.transportMode);
  setXmlValue(xmlDoc, "Transport > Delivery_terms > Code", data.incoterms);
  setXmlValue(xmlDoc, "Transport > Border_office > Code", data.officeEntry || data.officeCode);
  setXmlValue(xmlDoc, "Transport > Place_of_loading > Code", data.portLoading);
  setXmlValue(xmlDoc, "Transport > Location_of_goods", data.locationGoods);

  setXmlValue(xmlDoc, "Financial > Bank > Code", data.bankCode);
  setXmlValue(xmlDoc, "Financial > Bank > Name", data.bankName);
  setXmlValue(xmlDoc, "Financial > Bank > Branch", data.bankBranch);
  setXmlValue(xmlDoc, "Financial > Bank > Reference", data.bankRef);
  setXmlValue(xmlDoc, "Financial > Terms > Code", data.termsPayment);
  setXmlValue(xmlDoc, "Financial > Total_invoice", data.invoiceAmount || data.totals.totalValue);
  setXmlValue(xmlDoc, "Financial > Mode_of_payment", data.modePayment);
  setXmlValue(xmlDoc, "Financial > Amounts > Totals_taxes", data.taxTotalAmount);

  setXmlValue(xmlDoc, "Valuation > Total_cost", totalItems ? totalItems.toFixed(2) : "");
  setXmlValue(xmlDoc, "Valuation > Total_CIF", totalValue ? totalValue.toFixed(2) : "");
  setXmlValue(xmlDoc, "Valuation > Gs_Invoice > Amount_foreign_currency", data.invoiceAmount || data.totals.totalValue);
  setXmlValue(xmlDoc, "Valuation > Gs_Invoice > Amount_national_currency", data.invoiceAmount || data.totals.totalValue);
  setXmlValue(xmlDoc, "Valuation > Gs_Invoice > Currency_code", data.currency);
  setXmlValue(xmlDoc, "Valuation > Gs_Invoice > Currency_rate", data.exchangeRate || "");
  setXmlValue(xmlDoc, "Valuation > Gs_external_freight > Amount_foreign_currency", data.freight);
  setXmlValue(xmlDoc, "Valuation > Gs_external_freight > Amount_national_currency", data.freight);
  setXmlValue(xmlDoc, "Valuation > Gs_insurance > Amount_foreign_currency", data.insurance);
  setXmlValue(xmlDoc, "Valuation > Gs_insurance > Amount_national_currency", data.insurance);
  setXmlValue(xmlDoc, "Valuation > Gs_other_cost > Amount_foreign_currency", data.otherCharges);
  setXmlValue(xmlDoc, "Valuation > Gs_other_cost > Amount_national_currency", data.otherCharges);
  setXmlValue(xmlDoc, "Valuation > Total > Total_invoice", data.invoiceAmount || data.totals.totalValue);

  setXmlValue(xmlDoc, "Item > Packages > Number_of_packages", totalPackages);
  setXmlValue(xmlDoc, "Item > Packages > Marks1_of_packages", data.marksNumbers);
  setXmlValue(xmlDoc, "Item > Packages > Marks2_of_packages", data.containerNos);
  setXmlValue(xmlDoc, "Item > IncoTerms > Code", data.incoterms);
  setXmlValue(xmlDoc, "Item > Tarification > HScode > Commodity_code", item.hsCode || data.hsHeader);
  setXmlValue(xmlDoc, "Item > Tarification > Preference_code", data.preference);
  const proc = String(data.procedureCode || "").replace(/\s+/g, "");
  setXmlValue(xmlDoc, "Item > Tarification > Extended_customs_procedure", proc.slice(0, 4));
  setXmlValue(xmlDoc, "Item > Tarification > National_customs_procedure", proc.slice(4, 7));
  setXmlValue(xmlDoc, "Item > Tarification > Supplementary_unit > Suppplementary_unit_code", data.uomQty1 ? data.uomQty1.split(" ")[1] : "");
  setXmlValue(xmlDoc, "Item > Tarification > Supplementary_unit > Suppplementary_unit_quantity", data.uomQty1 ? data.uomQty1.split(" ")[0] : "");
  setXmlValue(xmlDoc, "Item > Tarification > Item_price", data.itemPrice || item.unitPrice);
  setXmlValue(xmlDoc, "Item > Goods_description > Country_of_origin_code", data.originCode);
  setXmlValue(xmlDoc, "Item > Goods_description > Description_of_goods", data.goodsDesc || item.description);
  setXmlValue(xmlDoc, "Item > Goods_description > Commercial_Description", item.description);
  setXmlValue(xmlDoc, "Item > Previous_doc > Summary_declaration", data.previousDoc);
  setXmlValue(xmlDoc, "Item > Licence_number", data.licenceNo);

  const taxLines = [
    { code: data.tax1Type, base: data.tax1Base, rate: data.tax1Rate, amount: data.tax1Amount, mp: data.tax1Mp },
    { code: data.tax2Type, base: data.tax2Base, rate: data.tax2Rate, amount: data.tax2Amount, mp: data.tax2Mp },
    { code: data.tax3Type, base: data.tax3Base, rate: data.tax3Rate, amount: data.tax3Amount, mp: data.tax3Mp },
    { code: data.tax4Type, base: data.tax4Base, rate: data.tax4Rate, amount: data.tax4Amount, mp: data.tax4Mp },
  ];
  const taxNodes = Array.from(xmlDoc.querySelectorAll("Item > Taxation > Taxation_line"));
  taxLines.forEach((tax, idx) => {
    const node = taxNodes[idx];
    if (!node) return;
    const code = node.querySelector("Duty_tax_code");
    const base = node.querySelector("Duty_tax_Base");
    const rate = node.querySelector("Duty_tax_rate");
    const amount = node.querySelector("Duty_tax_amount");
    const mp = node.querySelector("Duty_tax_MP");
    if (code) code.textContent = tax.code || "";
    if (base) base.textContent = tax.base || "";
    if (rate) rate.textContent = tax.rate || "";
    if (amount) amount.textContent = tax.amount || "";
    if (mp) mp.textContent = tax.mp || "";
  });
  setXmlValue(xmlDoc, "Item > Taxation > Item_taxes_amount", data.taxTotalAmount);

  const serializer = new XMLSerializer();
  return serializer.serializeToString(xmlDoc);
}

function toCsv(items) {
  const headers = [
    "HS Code",
    "Description",
    "Quantity",
    "UOM",
    "Unit Price",
    "Line Value",
  ];
  const rows = items.map((item) => [
    item.hsCode,
    item.description,
    item.quantity,
    item.uom,
    item.unitPrice,
    item.lineValue,
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\n");
}

function escapeCsv(value) {
  const text = String(value ?? "");
  if (text.includes(",") || text.includes("\n") || text.includes("\"")) {
    return `"${text.replace(/\"/g, '""')}"`;
  }
  return text;
}

function persistDraft() {
  const data = readFormValues();
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function restoreDraft() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    addItemRow();
    return;
  }
  try {
    const data = JSON.parse(raw);
    writeFormValues(data);
  } catch {
    addItemRow();
  }
}

function loadSample() {
  const sample = {
    declRef: "CUSDEC/2026/0001",
    consignorName: "BAADER ASIA PTE LTD",
    consignorAddress: "71 UNI CRESCENT #01-03 EXCALIBUR CENTRE SINGAPORE",
    consignorCountry: "SG",
    consigneeName: "BAIRAHA FARMS PLC",
    consigneeAddress: "407 GALLE ROAD COLOMBO-03",
    consigneeTin: "1040433057000",
    currency: "EUR",
    invoiceNo: "INV-2026-042",
    invoiceDate: "2026-03-10",
    freight: "550.00",
    insurance: "70.00",
    otherCharges: "0.00",
    items: [
      {
        hsCode: "84389000",
        description: "FINGER DISC, EV SHACKLE, SUSPENSION PIECE",
        quantity: "0.46",
        uom: "PK",
        unitPrice: "2402.57",
        lineValue: "1105.18",
      },
    ],
    p2Declaration: "IM4",
    p2Pages: "02 02",
    p2ConsigneeName: "BAIRAHA FARMS PLC",
    p2ConsigneeAddress: "407 GALLE ROAD COLOMBO-03",
    p2ConsigneeTin: "1040433057000",
    p2Item2Marks: "BX-221",
    p2Item2No: "2/3",
    p2Item2Hs: "85014010",
    p2Item2Origin: "SG",
    p2Item2Gross: "0.80",
    p2Item2Net: "0.72",
    p2Item2Price: "3800.00",
    p2Item2Value: "3800.00",
    p2Item3Marks: "BX-222",
    p2Item3No: "3/3",
    p2Item3Hs: "40169990",
    p2Item3Origin: "SG",
    p2Item3Gross: "1.20",
    p2Item3Net: "1.05",
    p2Item3Price: "5200.00",
    p2Item3Value: "5200.00",
    p2SummaryType1: "PAL",
    p2SummaryType2: "VAT",
    p2SummaryType3: "SSL",
  };
  writeFormValues(sample);
  persistDraft();
}

Object.keys(fields).forEach((key) => {
  const input = getInput(key);
  if (!input) return;
  input.addEventListener("input", () => {
    recalcAll();
    persistDraft();
  });
});

addItemBtn.addEventListener("click", () => {
  addItemRow();
  recalcAll();
  persistDraft();
});

validateBtn.addEventListener("click", () => {
  const data = readFormValues();
  const issues = validate(data);
  renderValidation(issues);
});

downloadBtn.addEventListener("click", () => {
  const data = readFormValues();
  const issues = validate(data);
  renderValidation(issues);
  const payload = JSON.stringify(data, null, 2);
  download("cusdec-draft.json", payload);
  toggleDownloadMenu(false);
});

itemsCsvBtn.addEventListener("click", () => {
  const data = readFormValues();
  const csv = toCsv(data.items);
  download("cusdec-items.csv", csv);
  toggleDownloadMenu(false);
});

downloadXmlBtn.addEventListener("click", () => {
  const data = readFormValues();
  const issues = validate(data);
  renderValidation(issues);
  const xml = buildIm4Xml(data);
  download("cusdec-im4.xml", xml);
  toggleDownloadMenu(false);
});

loadBtn.addEventListener("click", loadSample);
resetBtn.addEventListener("click", resetActivePage);
downloadMenuBtn.addEventListener("click", () => {
  toggleDownloadMenu();
});
downloadPdfBtn.addEventListener("click", () => {
  toggleDownloadMenu(false);
  window.print();
});

if (addPageTabBtn) {
  addPageTabBtn.addEventListener("click", (event) => {
    event.preventDefault();
    addContinuationPage();
  });
}

if (validationBar) {
  validationBar.addEventListener("click", (event) => {
    const addBtn = event.target.closest("#btnAddValidation");
    if (addBtn) {
      addValidation();
      return;
    }
    const close = event.target.closest(".tab-close");
    if (close) {
      event.preventDefault();
      const tab = close.closest(".validation-tab");
      if (!tab) return;
      removeValidation(tab.dataset.validation);
      return;
    }
    const tab = event.target.closest(".validation-tab");
    if (!tab) return;
    setActiveValidation(tab.dataset.validation);
  });
}

tabBar.addEventListener("click", (event) => {
  const addBtn = event.target.closest("#btnAddPageTab");
  if (addBtn) return;
  const close = event.target.closest(".tab-close");
  if (close) {
    event.preventDefault();
    const tab = close.closest(".tab");
    if (!tab) return;
    const targetId = tab.dataset.target;
    if (targetId === "page1") return;
    if (targetId === "page2") return;
    const tabs = Array.from(tabBar.querySelectorAll(".tab"));
    const currentIndex = tabs.indexOf(tab);
    const fallbackTab = currentIndex > 0 ? tabs[currentIndex - 1] : tabs[0];
    const idx = continuationConfigs.findIndex((cfg) => cfg.pageId === targetId);
    if (idx !== -1) {
      continuationConfigs.splice(idx, 1);
    }
    const pageEl = document.getElementById(targetId);
    if (pageEl) pageEl.remove();
    tab.remove();
    const active = tabBar.querySelector(".tab.active");
    if (active && active.dataset.target === targetId) {
      if (fallbackTab) showPage(fallbackTab.dataset.target);
    }
    renumberContinuationDisplays();
    return;
  }
  const tab = event.target.closest(".tab");
  if (!tab) return;
  showPage(tab.dataset.target);
});

document.addEventListener("click", (event) => {
  if (!downloadMenu || !downloadMenuBtn) return;
  if (downloadMenu.classList.contains("hidden")) return;
  const isInside = downloadMenu.contains(event.target) || downloadMenuBtn.contains(event.target);
  if (!isInside) toggleDownloadMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") toggleDownloadMenu(false);
});

restoreDraft();
recalcAll();
updateValidationTabStates();
setActiveTab("page1");
renumberContinuationDisplays();
